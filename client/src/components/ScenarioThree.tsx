"use client"

import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/ui/Card";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/ui/Select";
import {Button} from "@/ui/Button";
import {Route, TrendingUp} from "lucide-react";
import {ScrollArea} from "@/ui/Scroll-area";
import {useEffect, useState} from "react";
import {Map} from "@/components/Map";
import {getMostLoadedRoutes} from "@/api/SensorDataService/service";
import {SensorData} from "@/types/main";

function ScenarioThree() {
    const [timeFrom, setTimeFrom] = useState<string>("2025-10-15T08:00:00Z");
    const [timeTo, setTimeTo] = useState<string>("2025-10-15T18:00:00Z");
    const [topN, setTopN] = useState(10);
    const [sensorData, setSensorData] = useState<SensorData[] | undefined>(undefined);
    const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
    const [selectedRoutes, setSelectedRoutes] = useState<string[][] | undefined>(undefined);

    useEffect(() => {
        if (isAnalyzing) {
            getMostLoadedRoutes(timeFrom, timeTo, topN).then(res => {
                setSensorData(res);
            })
            setIsAnalyzing(!isAnalyzing);
        }
    }, [isAnalyzing]);

    const toggleRouteSelection = (routeId: number) => {
        setSelectedRoutes([sensorData![routeId].nodes]);
    };

    const handleAnalyzeCoMovement = () => {
        setIsAnalyzing(true);
    };

    return (
        <div>
            <Card>
                <CardHeader>
                    <CardTitle>Определение самых загруженных маршрутов</CardTitle>
                    <CardDescription>
                        Анализ топ-N маршрутов по интенсивности движения в заданный период
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div>
                            <label className="text-sm font-medium mb-2 block">Время от</label>
                            <Select value={timeFrom} onValueChange={setTimeFrom}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {Array.from({ length: 24 }, (_, i) => {
                                        const hour = i.toString().padStart(2, '0');
                                        return (
                                            <SelectItem key={hour} value={`${hour}:00`}>
                                                {hour}:00
                                            </SelectItem>
                                        );
                                    })}
                                </SelectContent>
                            </Select>
                        </div>
                        <div>
                            <label className="text-sm font-medium mb-2 block">Время до</label>
                            <Select value={timeTo} onValueChange={setTimeTo}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {Array.from({ length: 24 }, (_, i) => {
                                        const hour = i.toString().padStart(2, '0');
                                        return (
                                            <SelectItem key={hour} value={`${hour}:00`}>
                                                {hour}:00
                                            </SelectItem>
                                        );
                                    })}
                                </SelectContent>
                            </Select>
                        </div>
                        <div>
                            <label className="text-sm font-medium mb-2 block">Количество маршрутов</label>
                            <Select value={topN.toString()} onValueChange={(value) => setTopN(Number(value))}>
                                <SelectTrigger>
                                    <SelectValue/>
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="5">5</SelectItem>
                                    <SelectItem value="10">10</SelectItem>
                                    <SelectItem value="15">15</SelectItem>
                                    <SelectItem value="20">20</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="flex items-end">
                            <Button type={"button"}
                                    className="w-full p-2.5"
                                    onClick={handleAnalyzeCoMovement}
                            >
                                <div className="flex items-center justify-center">
                                    <TrendingUp className="w-4 h-4 mr-2"/>
                                    Запустить
                                </div>
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <div className="grid lg:grid-cols-3 gap-6 pb-6 pt-6">
                {/* Карта */}
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center">
                    <Route className="w-5 h-5 mr-2"/>
                    Визуализация загруженных маршрутов
                  </span>
                            <span className="text-sm font-normal text-gray-600">
                    Период: {timeFrom} - {timeTo}
                  </span>
                        </CardTitle>
                    </CardHeader>
                    <div className="md:col-span-2">
                        <Map routes={selectedRoutes}/>
                    </div>
                </Card>

                {/* Список маршрутов */}
                <Card>
                    <CardHeader>
                        <CardTitle>Топ-{topN} маршрутов</CardTitle>
                        <CardDescription>Кликните для показа на карте</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ScrollArea className="h-96">
                            <div className="space-y-2">
                                {sensorData?.map((route, idx) => (
                                    <div
                                        key={idx}
                                        className={`p-3 border rounded-lg cursor-pointer transition-all`}
                                        onClick={() => toggleRouteSelection(idx)}
                                    >
                                        <div className="flex items-center justify-between mb-2">
                                            <div className="flex items-center space-x-2">
                                                <div
                                                    className="w-3 h-3 rounded-full border border-white shadow"
                                                    style={{backgroundColor: '#000000'}}
                                                />
                                                <span className="font-medium text-sm">#{idx + 1}</span>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-2 text-xs">
                                            <div>
                                                <div className="text-gray-500">ТС всего</div>
                                                <div className="font-medium">{route.vehicleCount}</div>
                                            </div>
                                            <div>
                                                <div className="text-gray-500">ТС/час</div>
                                                <div className="font-medium">{route.vehiclesPerHour}</div>
                                            </div>
                                            <div>
                                                <div className="text-gray-500">Ср. скорость</div>
                                                <div className="font-medium">{route.avgSpeed} км/ч</div>
                                            </div>
                                            <div>
                                                <div className="text-gray-500">Ср. время</div>
                                                <div className="font-medium">{route.avgTimeMin} мин</div>
                                            </div>
                                        </div>

                                        <div className="mt-2 text-xs text-gray-600">
                                            Узлы: {route.nodes.join(" → ")}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </ScrollArea>
                    </CardContent>
                </Card>
            </div>

            {/* Сводная статистика */}
            <Card>
                <CardHeader>
                    <CardTitle>Сводная статистика по маршрутам</CardTitle>
                </CardHeader>

            </Card>
        </div>
    );
}

export {ScenarioThree};