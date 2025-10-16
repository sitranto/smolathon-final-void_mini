"use client"

import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/ui/Card";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/ui/Select";
import {Button} from "@/ui/Button";
import {Car, Gauge, Route, Timer, TrendingUp} from "lucide-react";
import {ScrollArea} from "@/ui/Scroll-area";
import {Badge} from "@/ui/Badge";
import {useMemo, useState} from "react";

function ScenarioThree() {
    const [timeFrom, setTimeFrom] = useState("08:00");
    const [timeTo, setTimeTo] = useState("10:00");
    const [topN, setTopN] = useState(10);
    const [selectedRoutes, setSelectedRoutes] = useState<number[]>([]);

    // Моковые данные: топ загруженных маршрутов
    const topRoutesData = [
        {
            id: 1,
            name: "Маршрут А",
            nodes: [1, 2, 7, 10],
            vehicleCount: 342,
            intensity: 114, // ТС/час
            avgSpeed: 38.5,
            avgTime: 18, // минут
            color: "#ef4444"
        },
        {
            id: 2,
            name: "Маршрут Б",
            nodes: [2, 3, 8, 9],
            vehicleCount: 298,
            intensity: 99,
            avgSpeed: 42.3,
            avgTime: 15,
            color: "#f97316"
        },
        {
            id: 3,
            name: "Маршрут В",
            nodes: [4, 9, 10],
            vehicleCount: 267,
            intensity: 89,
            avgSpeed: 35.2,
            avgTime: 12,
            color: "#eab308"
        },
        {
            id: 4,
            name: "Маршрут Г",
            nodes: [5, 7, 2],
            vehicleCount: 234,
            intensity: 78,
            avgSpeed: 45.1,
            avgTime: 14,
            color: "#22c55e"
        },
        {
            id: 5,
            name: "Маршрут Д",
            nodes: [3, 6, 8],
            vehicleCount: 215,
            intensity: 72,
            avgSpeed: 40.8,
            avgTime: 16,
            color: "#3b82f6"
        },
        {
            id: 6,
            name: "Маршрут Е",
            nodes: [1, 7, 3, 6],
            vehicleCount: 198,
            intensity: 66,
            avgSpeed: 36.9,
            avgTime: 20,
            color: "#8b5cf6"
        },
        {
            id: 7,
            name: "Маршрут Ж",
            nodes: [2, 5, 7],
            vehicleCount: 187,
            intensity: 62,
            avgSpeed: 39.4,
            avgTime: 13,
            color: "#ec4899"
        },
        {
            id: 8,
            name: "Маршрут З",
            nodes: [9, 4, 1],
            vehicleCount: 176,
            intensity: 59,
            avgSpeed: 41.2,
            avgTime: 11,
            color: "#06b6d4"
        },
        {
            id: 9,
            name: "Маршрут И",
            nodes: [6, 3, 2, 1],
            vehicleCount: 165,
            intensity: 55,
            avgSpeed: 37.6,
            avgTime: 19,
            color: "#84cc16"
        },
        {
            id: 10,
            name: "Маршрут К",
            nodes: [8, 9, 10],
            vehicleCount: 154,
            intensity: 51,
            avgSpeed: 43.8,
            avgTime: 10,
            color: "#f43f5e"
        }
    ];

    // Моковые данные: детекторы (узлы графа)
    const detectorsData = [
        {id: 1, name: "Детектор №1", address: "ул. Большая Советская / ул. Ленина", x: 32, y: 28},
        {id: 2, name: "Детектор №2", address: "ул. Николаева / ул. Кашена", x: 45, y: 35},
        {id: 3, name: "Детектор №3", address: "пр-т Гагарина / ул. Багратиона", x: 38, y: 42},
        {id: 4, name: "Детектор №4", address: "ул. Дзержинского / ул. Маршала Конева", x: 25, y: 38},
        {id: 5, name: "Детектор №5", address: "ул. Ново-Ленинградская / ул. Рыленкова", x: 55, y: 25},
        {id: 6, name: "Детектор №6", address: "ул. 2-я Краснинская / ул. Невского", x: 48, y: 52},
        {id: 7, name: "Детектор №7", address: "ул. Кутузова / ул. Тенишевой", x: 42, y: 30},
        {id: 8, name: "Детектор №8", address: "ул. Бакунина / ул. Коненкова", x: 35, y: 45},
        {id: 9, name: "Детектор №9", address: "ул. Соболева / ул. Кирова", x: 28, y: 40},
        {id: 10, name: "Детектор №10", address: "ул. Ленина / ул. Октябрьской Революции", x: 30, y: 32},
    ];

    const displayedRoutes = useMemo(() => {
        return topRoutesData.slice(0, topN);
    }, [topN]);

    // Отрисовка линии маршрута на карте
    const renderRouteLine = (nodes: number[], color: string, width: number = 2) => {
        const points = nodes.map(nodeId => {
            const detector = detectorsData.find(d => d.id === nodeId);
            return detector ? {x: detector.x, y: detector.y} : null;
        }).filter(p => p !== null);

        if (points.length < 2) return null;

        const pathData = points.reduce((path, point, index) => {
            if (index === 0) {
                return `M ${point!.x} ${point!.y}`;
            }
            return `${path} L ${point!.x} ${point!.y}`;
        }, '');

        return (
            <path
                d={pathData}
                fill="none"
                stroke={color}
                strokeWidth={width}
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={0.7}
            />
        );
    };


    const toggleRouteSelection = (routeId: number) => {
        setSelectedRoutes(prev =>
            prev.includes(routeId)
                ? prev.filter(id => id !== routeId)
                : [...prev, routeId]
        );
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
                    <CardContent>
                        <div
                            className="relative w-full h-96 bg-gradient-to-br from-green-50 to-blue-50 rounded-lg border overflow-hidden">
                            <svg className="w-full h-full" viewBox="0 0 100 100">
                                {/* Дороги */}
                                <line x1="0" y1="30" x2="100" y2="30" stroke="#cbd5e1" strokeWidth="0.5"/>
                                <line x1="0" y1="40" x2="100" y2="40" stroke="#94a3b8" strokeWidth="0.8"/>
                                <line x1="0" y1="50" x2="100" y2="50" stroke="#64748b" strokeWidth="1"/>
                                <line x1="30" y1="0" x2="30" y2="100" stroke="#cbd5e1" strokeWidth="0.5"/>
                                <line x1="45" y1="0" x2="45" y2="100" stroke="#94a3b8" strokeWidth="0.8"/>
                                <line x1="60" y1="0" x2="60" y2="100" stroke="#64748b" strokeWidth="1"/>

                                {/* Маршруты */}
                                {displayedRoutes.map((route, idx) => {
                                    const isSelected = selectedRoutes.includes(route.id) || selectedRoutes.length === 0;
                                    if (!isSelected) return null;

                                    const strokeWidth = 0.5 + (route.intensity / 114) * 3;
                                    return (
                                        <g key={route.id}>
                                            {renderRouteLine(route.nodes, route.color, strokeWidth)}
                                        </g>
                                    );
                                })}

                                {/* Детекторы */}
                                {detectorsData.map(detector => (
                                    <g key={detector.id}>
                                        <circle
                                            cx={detector.x}
                                            cy={detector.y}
                                            r="2"
                                            fill="#10b981"
                                            stroke="#fff"
                                            strokeWidth="0.5"
                                        />
                                    </g>
                                ))}
                            </svg>

                            {/* Легенда интенсивности */}
                            <div className="absolute bottom-4 right-4 bg-white rounded-lg shadow-md p-3">
                                <div className="text-xs font-medium mb-2">Интенсивность</div>
                                <div className="space-y-1">
                                    <div className="flex items-center space-x-2">
                                        <div className="w-6 h-0.5 bg-gray-400"></div>
                                        <span className="text-xs">Низкая</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <div className="w-6 h-1 bg-gray-600"></div>
                                        <span className="text-xs">Средняя</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <div className="w-6 h-1.5 bg-gray-800"></div>
                                        <span className="text-xs">Высокая</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </CardContent>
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
                                {displayedRoutes.map((route, idx) => (
                                    <div
                                        key={route.id}
                                        className={`p-3 border rounded-lg cursor-pointer transition-all ${
                                            selectedRoutes.includes(route.id)
                                                ? 'border-primary bg-primary/5'
                                                : 'border-gray-200 hover:border-gray-300'
                                        }`}
                                        onClick={() => toggleRouteSelection(route.id)}
                                    >
                                        <div className="flex items-center justify-between mb-2">
                                            <div className="flex items-center space-x-2">
                                                <div
                                                    className="w-3 h-3 rounded-full border border-white shadow"
                                                    style={{backgroundColor: route.color}}
                                                />
                                                <span className="font-medium text-sm">#{idx + 1} {route.name}</span>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-2 text-xs">
                                            <div>
                                                <div className="text-gray-500">ТС всего</div>
                                                <div className="font-medium">{route.vehicleCount}</div>
                                            </div>
                                            <div>
                                                <div className="text-gray-500">ТС/час</div>
                                                <div className="font-medium">{route.intensity}</div>
                                            </div>
                                            <div>
                                                <div className="text-gray-500">Ср. скорость</div>
                                                <div className="font-medium">{route.avgSpeed} км/ч</div>
                                            </div>
                                            <div>
                                                <div className="text-gray-500">Ср. время</div>
                                                <div className="font-medium">{route.avgTime} мин</div>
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
                <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        <div className="p-4 bg-gradient-to-br from-red-50 to-red-100 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                                <Car className="w-5 h-5 text-red-600"/>
                                <Badge variant="outline" className="bg-white">Макс</Badge>
                            </div>
                            <div className="text-sm text-gray-600">Интенсивность</div>
                            <div className="text-xl font-bold text-red-600">
                                {Math.max(...displayedRoutes.map(r => r.intensity))} ТС/ч
                            </div>
                        </div>

                        <div className="p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                                <Gauge className="w-5 h-5 text-orange-600"/>
                                <Badge variant="outline" className="bg-white">Сред</Badge>
                            </div>
                            <div className="text-sm text-gray-600">Скорость</div>
                            <div className="text-xl font-bold text-orange-600">
                                {(displayedRoutes.reduce((sum, r) => sum + r.avgSpeed, 0) / displayedRoutes.length).toFixed(1)} км/ч
                            </div>
                        </div>

                        <div className="p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                                <Timer className="w-5 h-5 text-green-600"/>
                                <Badge variant="outline" className="bg-white">Сред</Badge>
                            </div>
                            <div className="text-sm text-gray-600">Время</div>
                            <div className="text-xl font-bold text-green-600">
                                {(displayedRoutes.reduce((sum, r) => sum + r.avgTime, 0) / displayedRoutes.length).toFixed(1)} мин
                            </div>
                        </div>

                        <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                                <TrendingUp className="w-5 h-5 text-blue-600"/>
                                <Badge variant="outline" className="bg-white">Всего</Badge>
                            </div>
                            <div className="text-sm text-gray-600">Транспорт</div>
                            <div className="text-xl font-bold text-blue-600">
                                {displayedRoutes.reduce((sum, r) => sum + r.vehicleCount, 0).toLocaleString()}
                            </div>
                        </div>

                        <div className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                                <Route className="w-5 h-5 text-purple-600"/>
                                <Badge variant="outline" className="bg-white">Всего</Badge>
                            </div>
                            <div className="text-sm text-gray-600">Маршрутов</div>
                            <div className="text-xl font-bold text-purple-600">
                                {displayedRoutes.length}
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

export {ScenarioThree};