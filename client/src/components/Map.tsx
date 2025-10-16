'use client';

import React, {useEffect, useRef, useState} from 'react';
import maplibregl, {GeoJSONSource, LngLatBoundsLike} from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import {GeoJSON} from "geojson";
import constants from "@/lib/constants.json"

const OSRM_HOST = constants.OSRMUrl;

const sensors = [ // TODO резолв с api
    {id: 'D1', name: 'Сенсор 1', lat: 54.789358814745, lon: 32.035550306418},
    {id: 'D2', name: 'Сенсор 2', lat: 54.780969625604, lon: 32.037309835532},
    {id: 'D3', name: 'Сенсор 3', lat: 54.777677816468, lon: 32.051729391196},
    {id: 'D4', name: 'Сенсор 4', lat: 54.776984769882, lon: 32.054647634604},
    {id: 'D5', name: 'Сенсор 5', lat: 54.780103386015, lon: 32.057694624045},
    {id: 'D6', name: 'Сенсор 6', lat: 54.783371179261, lon: 32.058335520619},
    {id: 'D7', name: 'Сенсор 7', lat: 54.784310661667, lon: 32.061857412436},
    {id: 'D8', name: 'Сенсор 8', lat: 54.790472293085, lon: 32.051600645163},
    {id: 'D9', name: 'Сенсор 9', lat: 54.79042280581, lon: 32.043918798545},
    {id: 'D10', name: 'Сенсор 10', lat: 54.789804209761, lon: 32.063273618796},
    {id: 'D11', name: 'Сенсор 11', lat: 54.788690713022, lon: 32.051986883261},
    {id: 'D12', name: 'Сенсор 12', lat: 54.78127899239, lon: 32.055892179587},
    {id: 'D13', name: 'Сенсор 13', lat: 54.781105747281, lon: 32.05248040972},
    {id: 'D14', name: 'Сенсор 14', lat: 54.780685006071, lon: 32.050270269492},
    {id: 'D15', name: 'Сенсор 15', lat: 54.784620002897, lon: 32.051536272147},
    {id: 'D16', name: 'Сенсор 16', lat: 54.783432119671, lon: 32.049133012869},
    {id: 'D17', name: 'Сенсор 17', lat: 54.784026065645, lon: 32.044841478446},
    {id: 'D18', name: 'Сенсор 18', lat: 54.780116112768, lon: 32.045275943653}
]

/**
 * Рисует маршрут на карте {@link map} между всеми последовательно перечисленными
 * сенсорами {@link selectedIds}. Использует для рисования OSRM,
 * линк до которой указан в {@link constants}.
 * @param selectedIds - массив последовательно выбранных id сенсоров, по которым проходит
 * маршрут.
 * @param sensors - массив объектов всех активных сенсоров в кластере.
 * @param map - карта, на которой будет отрисован маршрут.
 */
async function drawRoute(selectedIds: string[], sensors: {
    id: string,
    name: string,
    lat: number,
    lon: number
}[], map: maplibregl.Map) {
    const coords = selectedIds.map(id => {
        const s = sensors.find(x => x.id === id)
        if (!s) throw new Error('Sensor not found: ' + id)
        return `${s.lon},${s.lat}`
    }).join(';')

    const url = `${OSRM_HOST}/route/v1/driving/${coords}?overview=full&geometries=geojson&steps=false&overview=full`

    const res = await fetch(url)
    if (!res.ok) {
        console.error('OSRM error', res.status, await res.text())
        throw new Error('Routing failed')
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
                waypoints: selectedIds.join('→'),
                total_distance: data.routes[0].distance,
                total_duration: data.routes[0].duration
            }
        }]
    }

    const source: GeoJSONSource = map.getSource('route') as GeoJSONSource

    if (source) {
        source.setData(routeGeo)
    } else {
        map.addSource('route', {type: 'geojson', data: routeGeo})
        map.addLayer({
            id: 'route-line',
            type: 'line',
            source: 'route',
            layout: {'line-cap': 'round', 'line-join': 'round'},
            paint: {
                'line-width': 5,
                'line-color': '#1f78b4',
                'line-opacity': 0.9
            }
        })
    }

    const coordsArr: [] = geometry.coordinates
    const lons = coordsArr.map(c => c[0]), lats = coordsArr.map(c => c[1])
    const bbox: LngLatBoundsLike = [[Math.min(...lons), Math.min(...lats)], [Math.max(...lons), Math.max(...lats)]]
    map.fitBounds(bbox, {padding: 40})
}

/**
 * Клиентский компонент карты. Отображает карту open-source библиотеки maplibre-gl
 * {@link maplibre-gl.Map}.
 */
function Map() {
    const mapContainer = useRef(null)
    const mapRef = useRef<maplibregl.Map | null>(null)
    const [selectedIds, setSelectedIds] = useState<string[]>([])
    const [status, setStatus] = useState('')

    useEffect(() => {
        if (!mapContainer.current) return

        const map = new maplibregl.Map({
            container: mapContainer.current,
            style: 'https://basemaps.cartocdn.com/gl/positron-gl-style/style.json',
            center: [32.04, 54.783],
            zoom: 13
        })

        mapRef.current = map
        map.addControl(new maplibregl.NavigationControl())
        map.on('load', () => {
            const sensorsGeo: GeoJSON = {
                type: 'FeatureCollection',
                features: sensors.map(s => ({
                    type: 'Feature',
                    geometry: {type: 'Point', coordinates: [s.lon, s.lat]},
                    properties: {id: s.id, name: s.name}
                }))
            }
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

            map.on('mouseenter', 'sensors-circle', () => {
                map.getCanvas().style.cursor = 'pointer'
            })
            map.on('mouseleave', 'sensors-circle', () => {
                map.getCanvas().style.cursor = ''
            })

            map.on('click', 'sensors-circle', (e) => {
                const props = e.features![0].properties
                const id: string = props.id
                setSelectedIds((prev: string[]) => {
                    if (prev.includes(id)) return prev.filter(x => x !== id)
                    return [...prev, id]
                })
            })
        })

        return () => {
            map.remove()
        }
    }, [])

    const handleDrawRoute = async () => {
        if (!mapRef.current) return
        if (selectedIds.length < 2) {
            setStatus('Выберите минимум 2 сенсора')
            return
        }
        setStatus('Запрашиваю маршрут...')
        try {
            await drawRoute(selectedIds, sensors, mapRef.current)
            setStatus('Маршрут отрисован')
        } catch (err: unknown) {
            console.error(err)
            if (err instanceof Error) {
                setStatus('Ошибка роутинга: ' + (err.message || err))
            }
        }
    }

    const handleClear = () => {
        setSelectedIds([])
        setStatus('')
        const map = mapRef.current
        if (!map) return

        const source: GeoJSONSource = map.getSource('route') as GeoJSONSource
        if (source) {
            source.setData({type: 'FeatureCollection', features: []})
        }
    }

    return (
            <div style={{height: '100%', display: 'flex', flexDirection: 'column', border: 'gray-300', borderRadius: '40px'}}>
                <div style={{
                    padding: 8,
                    background: '#1f2937',
                    color: 'white',
                    display: 'flex',
                    gap: 12,
                    alignItems: 'center'
                }}>
                    <strong>Smolensk routing demo</strong>
                    <div>Выбранные: {selectedIds.length ? selectedIds.join(' → ') : <em>нет</em>}</div>
                    <button onClick={handleDrawRoute} style={{marginLeft: 'auto'}}>Построить маршрут</button>
                    <button onClick={handleClear}>Очистить</button>
                </div>

                <div ref={mapContainer} style={{flex: 1}}/>

                <div style={{padding: 8, fontSize: 13}}>{status}</div>
            </div>
    )
}

export {Map};