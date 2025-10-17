"use client"

import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/ui/Card";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/ui/Select";
import {Button} from "@/ui/Button";
import {Car, Gauge, Route, Timer, TrendingUp} from "lucide-react";
import {ScrollArea} from "@/ui/Scroll-area";
import {useEffect, useState} from "react";
import {Map} from "@/components/Map";
import {getMostLoadedRoutes} from "@/api/SensorDataService/service";
import {SensorData} from "@/types/main";
import {Badge} from "@/ui/Badge";

function ScenarioThree() {
    const [timeFrom, setTimeFrom] = useState<string>("08:00");
    const [timeTo, setTimeTo] = useState<string>("18:00");
    const [topN, setTopN] = useState(10);
    const [sensorData, setSensorData] = useState<SensorData[] | undefined>(undefined);
    const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
    const [selectedRoutes, setSelectedRoutes] = useState<string[][] | undefined>(undefined);

    useEffect(() => {
        if (isAnalyzing) {
            getMostLoadedRoutes(`2025-10-15T${timeFrom}:00Z`, `2025-10-15T${timeTo}:00Z`, topN).then(res => {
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
                                {sensorData?.map((route, idx) => {
                                    // Проверка: выбран ли этот маршрут?
                                    const isSelected = selectedRoutes?.[0]?.join(',') === route.nodes.join(',');

                                    return (
                                        <div
                                            key={idx}
                                            className={`p-3 border rounded-lg cursor-pointer transition-all ${
                                                isSelected
                                                    ? 'border-green-500 bg-green-50'
                                                    : 'border-gray-200 hover:border-gray-300'
                                            }`}
                                            onClick={() => toggleRouteSelection(idx)}
                                        >
                                            <div className="flex items-center justify-between mb-2">
                                                <div className="flex items-center space-x-2">
                                                    <div
                                                        className="w-3 h-3 rounded-full border border-white shadow"
                                                        style={{
                                                            backgroundColor: isSelected ? '#10b981' : '#000000'
                                                        }}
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
                                    );
                                })}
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
                <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        <div className="p-4 bg-gradient-to-br from-red-50 to-red-100 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                                <Car className="w-5 h-5 text-red-600"/>
                                <Badge variant="outline" className="bg-white">Макс</Badge>
                            </div>
                            <div className="text-sm text-gray-600">Интенсивность</div>
                            <div className="text-xl font-bold text-red-600">
                                {sensorData && sensorData.length > 0
                                    ? Math.max(...sensorData.map(r => r.vehiclesPerHour))
                                    : 0
                                } ТС/ч
                            </div>
                        </div>

                        <div className="p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                                <Gauge className="w-5 h-5 text-orange-600"/>
                                <Badge variant="outline" className="bg-white">Сред</Badge>
                            </div>
                            <div className="text-sm text-gray-600">Скорость</div>
                            <div className="text-xl font-bold text-orange-600">
                                {(sensorData && sensorData.length > 0
                                        ? sensorData.reduce((sum, r) => sum + r.avgSpeed, 0) / sensorData.length
                                        : 0
                                ).toFixed(1)} км/ч
                            </div>
                        </div>

                        <div className="p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                                <Timer className="w-5 h-5 text-green-600"/>
                                <Badge variant="outline" className="bg-white">Сред</Badge>
                            </div>
                            <div className="text-sm text-gray-600">Время</div>
                            <div className="text-xl font-bold text-green-600">
                                {(sensorData && sensorData.length > 0
                                        ? sensorData.reduce((sum, r) => sum + r.avgTimeMin, 0) / sensorData.length
                                        : 0
                                ).toFixed(1)} мин
                            </div>
                        </div>

                        <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                                <TrendingUp className="w-5 h-5 text-blue-600"/>
                                <Badge variant="outline" className="bg-white">Всего</Badge>
                            </div>
                            <div className="text-sm text-gray-600">Транспорт</div>
                            <div className="text-xl font-bold text-blue-600">
                                {sensorData && sensorData.length > 0
                                    ? sensorData.reduce((sum, r) => sum + r.vehicleCount, 0).toLocaleString()
                                    : 0
                                }
                            </div>
                        </div>

                        <div className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                                <Route className="w-5 h-5 text-purple-600"/>
                                <Badge variant="outline" className="bg-white">Всего</Badge>
                            </div>
                            <div className="text-sm text-gray-600">Маршрутов</div>
                            <div className="text-xl font-bold text-purple-600">
                                {sensorData?.length || 0}
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

export {ScenarioThree};