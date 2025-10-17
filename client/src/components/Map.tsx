'use client';

import React, {useEffect, useRef, useState} from 'react';
import maplibregl, {LngLatBoundsLike} from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import {GeoJSON} from "geojson";
import constants from "@/lib/constants.json"
import {CompanionsData, Sensor} from "@/types/main";
import {getAllSensors} from "@/api/SensorService/service";

const OSRM_HOST = constants.OSRMUrl;

const ROUTE_COLORS = [
    '#1f78b4', '#33a02c', '#e31a1c', '#ff7f00', '#6a3d9a', '#b15928', '#a6cee3', '#b2df8a'
]

async function drawRouteForCompanion(map: maplibregl.Map, companion: CompanionsData, sensors: Sensor[], routeIndex: number) {
    const selectedIds = companion.matchedSensorIds
    const coords = selectedIds.map(id => {
        const s = sensors.find(x => x.id === id)
        if (!s) throw new Error('Sensor not found: ' + id)
        return `${s.longitude},${s.latitude}`
    }).join(';')


    const url = `${OSRM_HOST}/route/v1/driving/${coords}?overview=full&geometries=geojson&steps=false&overview=full`
    const res = await fetch(url)
    if (!res.ok) {
        console.error('OSRM error', res.status, await res.text())
        throw new Error('Routing failed for companion ' + companion.targetCarId)
    }
    const data = await res.json()
    if (!data.routes || !data.routes.length) throw new Error('No route returned')


    const geometry = data.routes[0].geometry
    const routeGeo: GeoJSON = {
        type: 'FeatureCollection',
        features: [{
            type: 'Feature',
            geometry,
            properties: {
                targetCarId: companion.targetCarId,
                companionCarId: companion.companionCarId,
                total_distance: data.routes[0].distance,
                total_duration: data.routes[0].duration
            }
        }]
    }


    const sourceId = `route-source-${routeIndex}`
    const layerId = `route-line-${routeIndex}`


    if (map.getLayer(layerId)) map.removeLayer(layerId)
    if (map.getSource(sourceId)) map.removeSource(sourceId)


    map.addSource(sourceId, {type: 'geojson', data: routeGeo})
    map.addLayer({
        id: layerId,
        type: 'line',
        source: sourceId,
        layout: {'line-cap': 'round', 'line-join': 'round'},
        paint: {
            'line-width': 4,
            'line-color': ROUTE_COLORS[routeIndex % ROUTE_COLORS.length],
            'line-opacity': 0.95
        }
    })


    const coordsArr: number[][] = geometry.coordinates
    const lons = coordsArr.map(c => c[0])
    const lats = coordsArr.map(c => c[1])
    const bbox: LngLatBoundsLike = [[Math.min(...lons), Math.min(...lats)], [Math.max(...lons), Math.max(...lats)]]
    return bbox
}

interface MapProps {
    companions?: CompanionsData[];
}

function Map({companions}: MapProps) {
    const mapContainer = useRef<HTMLDivElement | null>(null)
    const mapRef = useRef<maplibregl.Map | null>(null)
    const [selectedIds, setSelectedIds] = useState<string[]>([])
    const [status, setStatus] = useState('')
    const [sensors, setSensors] = useState<Sensor[]>([])

    useEffect(() => {
        let mounted = true
        getAllSensors().then(res => {
            if (!mounted) return
            setSensors(res)
        }).catch(err => {
            console.error('Failed to load sensors', err)
        })
        return () => { mounted = false }
    }, [])

    useEffect(() => {
        if (!mapContainer.current) return
        if (mapRef.current) return // already initialized

        const map = new maplibregl.Map({
            container: mapContainer.current,
            style: 'https://basemaps.cartocdn.com/gl/positron-gl-style/style.json',
            center: [32.04, 54.783],
            zoom: 13
        })

        mapRef.current = map
        map.addControl(new maplibregl.NavigationControl())

        map.on('load', () => {

        })

        return () => {
            map.remove()
            mapRef.current = null
        }
    }, [])

    useEffect(() => {
        const map = mapRef.current
        if (!map) return
        if (!sensors.length) return

        const sensorIdsToShow = companions && companions.length
            ? Array.from(new Set(companions.flatMap(c => c.matchedSensorIds)))
            : sensors.map(s => s.id)

        const sensorsGeo: GeoJSON = {
            type: 'FeatureCollection',
            features: sensors
                .filter(s => sensorIdsToShow.includes(s.id))
                .map(s => ({
                    type: 'Feature',
                    geometry: { type: 'Point', coordinates: [s.longitude, s.latitude] },
                    properties: { id: s.id, name: s.id }
                }))
        }

        // remove old sensors source/layer if exist
        if (map.getLayer('sensors-circle')) map.removeLayer('sensors-circle')
        if (map.getSource('sensors')) map.removeSource('sensors')

        map.addSource('sensors', {type: 'geojson', data: sensorsGeo})
        map.addLayer({
            id: 'sensors-circle',
            type: 'circle',
            source: 'sensors',
            paint: {
                'circle-radius': 6,
                'circle-color': '#e74c3c',
                'circle-stroke-width': 2,
                'circle-stroke-color': '#fff'
            }
        })

        // интерактивность точек — только если нет режима companions (чтобы не мешать просмотру нескольких маршрутов)
        if (!companions || !companions.length) {
            map.on('mouseenter', 'sensors-circle', () => map.getCanvas().style.cursor = 'pointer')
            map.on('mouseleave', 'sensors-circle', () => map.getCanvas().style.cursor = '')

            map.on('click', 'sensors-circle', (e) => {
                const props = (e.features![0].properties)
                const id: string = props.id
                setSelectedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
            })
        }

        const existingRouteLayers = map.getStyle().layers?.filter(l => l.id && typeof l.id === 'string' && l.id.startsWith('route-line-')).map(l => l.id as string) || []
        existingRouteLayers.forEach(id => { if (map.getLayer(id)) map.removeLayer(id) })
        const existingRouteSources = Object.keys(map.getStyle().sources || {}).filter(s => s.startsWith('route-source-'))
        existingRouteSources.forEach(id => { if (map.getSource(id)) map.removeSource(id) })

        if (companions && companions.length) {
            setStatus('Запрашиваю ' + companions.length + ' маршрутов...')
            ;(async () => {
                try {
                    const bboxes = await Promise.all(companions.map((c, idx) => drawRouteForCompanion(map, c, sensors, idx)))
                    const allLons: number[] = []
                    const allLats: number[] = []
                    bboxes.forEach(b => {
                        const [[minLon, minLat], [maxLon, maxLat]] = b as [[number, number], [number, number]]
                        allLons.push(minLon, maxLon)
                        allLats.push(minLat, maxLat)
                    })
                    if (allLons.length && allLats.length) {
                        const bbox: LngLatBoundsLike = [[Math.min(...allLons), Math.min(...allLats)], [Math.max(...allLons), Math.max(...allLats)]]
                        map.fitBounds(bbox, {padding: 40})
                    }
                    setStatus('Отрисовано ' + companions.length + ' маршрутов')
                } catch (err) {
                    console.error(err)
                    setStatus('Ошибка при отрисовке маршрутов')
                }
            })()
        } else {
            setStatus('')
        }

    }, [sensors, companions])

    const handleDrawRoute = async () => {
        const map = mapRef.current
        if (!map) return
        if (selectedIds.length < 2) {
            setStatus('Выберите минимум 2 сенсора')
            return
        }
        setStatus('Запрашиваю маршрут...')
        try {
            await drawRouteForCompanion(map, {targetCarId: 'manual', companionCarId: 'manual', matchedNodesCount: 0, startTime: new Date(), endTime: new Date(), duration: 0, matchedSensorIds: selectedIds}, sensors, 9999)
            setStatus('Маршрут отрисован')
        } catch (err: unknown) {
            console.error(err)
            if (err instanceof Error) setStatus('Ошибка роутинга: ' + err.message)
        }
    }

    const handleClear = () => {
        setSelectedIds([])
        setStatus('')
        const map = mapRef.current
        if (!map) return
        const routeSources = Object.keys(map.getStyle().sources || {}).filter(s => s.startsWith('route-source-'))
        routeSources.forEach(id => { if (map.getSource(id)) map.removeSource(id) })
        const routeLayers = map.getStyle().layers?.filter(l => (l.id as string).startsWith('route-line-')).map(l => l.id as string) || []
        routeLayers.forEach(id => { if (map.getLayer(id)) map.removeLayer(id) })
    }

    return (
        <div style={{height: '100%', display: 'flex', flexDirection: 'column', border: '1px solid #e5e7eb', borderRadius: '12px', minHeight: '400px'}}>
            <div ref={mapContainer} style={{flex: 1}}/>
            <div style={{padding: 8, fontSize: 13}}>{status}</div>
        </div>
    )
}

export {Map};