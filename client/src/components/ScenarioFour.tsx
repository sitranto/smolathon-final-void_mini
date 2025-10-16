"use client"

import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/ui/Card";
import {Button} from "@/ui/Button";
import {Separator} from "@/ui/Separator";
import {Badge} from "@/ui/Badge";
import {BarChart3, Gauge, TrendingUp} from "lucide-react";
import {useState} from "react";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/ui/Select";


function ScenarioFour() {
    const [period1From, setPeriod1From] = useState("08:00");
    const [period1To, setPeriod1To] = useState("10:00");
    const [period2From, setPeriod2From] = useState("17:00");
    const [period2To, setPeriod2To] = useState("19:00");
    const [comparisonMode, setComparisonMode] = useState(false);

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

    return (
        <div>
            <Card>
                <CardHeader>
                    <CardTitle>Сравнение транспортных потоков в разное время</CardTitle>
                    <CardDescription>
                        Визуальное сравнение изменений в основных транспортных потоках
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                            <div className="flex items-center space-x-2">
                                <div className="w-3 h-3 rounded bg-blue-500"></div>
                                <h3 className="font-medium">Период 1 (утренний час пик)</h3>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm font-medium mb-2 block">Время от</label>
                                    <Select value={period1From} onValueChange={setPeriod1From}>
                                        <SelectTrigger>
                                            <SelectValue/>
                                        </SelectTrigger>
                                        <SelectContent>
                                            {Array.from({length: 24}, (_, i) => {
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
                                    <Select value={period1To} onValueChange={setPeriod1To}>
                                        <SelectTrigger>
                                            <SelectValue/>
                                        </SelectTrigger>
                                        <SelectContent>
                                            {Array.from({length: 24}, (_, i) => {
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
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center space-x-2">
                                <div className="w-3 h-3 rounded bg-orange-500"></div>
                                <h3 className="font-medium">Период 2 (вечерний час пик)</h3>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm font-medium mb-2 block">Время от</label>
                                    <Select value={period2From} onValueChange={setPeriod2From}>
                                        <SelectTrigger>
                                            <SelectValue/>
                                        </SelectTrigger>
                                        <SelectContent>
                                            {Array.from({length: 24}, (_, i) => {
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
                                    <Select value={period2To} onValueChange={setPeriod2To}>
                                        <SelectTrigger>
                                            <SelectValue/>
                                        </SelectTrigger>
                                        <SelectContent>
                                            {Array.from({length: 24}, (_, i) => {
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
                            </div>
                        </div>
                    </div>

                    <div className="mt-4 flex justify-center">
                        <Button type={"button"} onClick={() => setComparisonMode(!comparisonMode)}
                                className="p-2.5"
                        >
                            <div className="flex justify-center items-center">
                                <BarChart3 className="w-4 h-4 mr-2"/>
                                {comparisonMode ? "Обновить" : "Запустить"} сравнение
                            </div>
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {
                comparisonMode && (
                    <div className="space-x-2">
                        <div className="grid md:grid-cols-2 w-full gap-6 pt-6">
                            {/* Период 1 */}
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center">
                                        <div className="w-3 h-3 rounded bg-blue-500 mr-2"></div>
                                        Период 1: {period1From} - {period1To}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div
                                        className="relative w-full h-80 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border overflow-hidden">
                                        <svg className="w-full h-full" viewBox="0 0 100 100">
                                            {/* Дороги */}
                                            <line x1="0" y1="30" x2="100" y2="30" stroke="#cbd5e1"
                                                  strokeWidth="0.5"/>
                                            <line x1="0" y1="40" x2="100" y2="40" stroke="#94a3b8"
                                                  strokeWidth="0.8"/>
                                            <line x1="0" y1="50" x2="100" y2="50" stroke="#64748b" strokeWidth="1"/>
                                            <line x1="30" y1="0" x2="30" y2="100" stroke="#cbd5e1"
                                                  strokeWidth="0.5"/>
                                            <line x1="45" y1="0" x2="45" y2="100" stroke="#94a3b8"
                                                  strokeWidth="0.8"/>
                                            <line x1="60" y1="0" x2="60" y2="100" stroke="#64748b" strokeWidth="1"/>

                                            {/* Маршруты утра */}
                                            {topRoutesData.slice(0, 5).map((route, idx) => {
                                                const strokeWidth = 0.8 + (route.intensity / 114) * 2.5;
                                                return <g
                                                    key={`period1-route-${route.id}`}>{renderRouteLine(route.nodes, "#3b82f6", strokeWidth)}</g>;
                                            })}

                                            {/* Детекторы */}
                                            {detectorsData.map(detector => (
                                                <circle
                                                    key={detector.id}
                                                    cx={detector.x}
                                                    cy={detector.y}
                                                    r="2"
                                                    fill="#3b82f6"
                                                    stroke="#fff"
                                                    strokeWidth="0.5"
                                                />
                                            ))}
                                        </svg>
                                    </div>

                                    <Separator/>

                                    <div className="grid grid-cols-3 gap-3">
                                        <div className="text-center">
                                            <div className="text-sm text-gray-600">Всего ТС</div>
                                            <div className="text-xl font-bold text-blue-600">1,547</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="text-sm text-gray-600">Интенсивность</div>
                                            <div className="text-xl font-bold text-blue-600">774 ТС/ч</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="text-sm text-gray-600">Ср. скорость</div>
                                            <div className="text-xl font-bold text-blue-600">35.2 км/ч</div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Период 2 */}
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center">
                                        <div className="w-3 h-3 rounded bg-orange-500 mr-2"></div>
                                        Период 2: {period2From} - {period2To}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div
                                        className="relative w-full h-80 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg border overflow-hidden">
                                        <svg className="w-full h-full" viewBox="0 0 100 100">
                                            {/* Дороги */}
                                            <line x1="0" y1="30" x2="100" y2="30" stroke="#cbd5e1"
                                                  strokeWidth="0.5"/>
                                            <line x1="0" y1="40" x2="100" y2="40" stroke="#94a3b8"
                                                  strokeWidth="0.8"/>
                                            <line x1="0" y1="50" x2="100" y2="50" stroke="#64748b" strokeWidth="1"/>
                                            <line x1="30" y1="0" x2="30" y2="100" stroke="#cbd5e1"
                                                  strokeWidth="0.5"/>
                                            <line x1="45" y1="0" x2="45" y2="100" stroke="#94a3b8"
                                                  strokeWidth="0.8"/>
                                            <line x1="60" y1="0" x2="60" y2="100" stroke="#64748b" strokeWidth="1"/>

                                            {/* Маршруты вечера (немного другие) */}
                                            {topRoutesData.slice(2, 7).map((route, idx) => {
                                                const strokeWidth = 1 + (route.intensity / 114) * 2.8;
                                                return <g
                                                    key={`period2-route-${route.id}`}>{renderRouteLine(route.nodes, "#f97316", strokeWidth)}</g>;
                                            })}

                                            {/* Детекторы */}
                                            {detectorsData.map(detector => (
                                                <circle
                                                    key={detector.id}
                                                    cx={detector.x}
                                                    cy={detector.y}
                                                    r="2"
                                                    fill="#f97316"
                                                    stroke="#fff"
                                                    strokeWidth="0.5"
                                                />
                                            ))}
                                        </svg>
                                    </div>

                                    <Separator/>

                                    <div className="grid grid-cols-3 gap-3">
                                        <div className="text-center">
                                            <div className="text-sm text-gray-600">Всего ТС</div>
                                            <div className="text-xl font-bold text-orange-600">1,892</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="text-sm text-gray-600">Интенсивность</div>
                                            <div className="text-xl font-bold text-orange-600">946 ТС/ч</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="text-sm text-gray-600">Ср. скорость</div>
                                            <div className="text-xl font-bold text-orange-600">28.7 км/ч</div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        <div className="pt-6">
                            {/* Сравнительная аналитика */}
                            <Card>
                                <CardHeader>
                                    <CardTitle>Сравнительная аналитика</CardTitle>
                                    <CardDescription>
                                        Ключевые различия между периодами
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="grid md:grid-cols-3 gap-6">
                                        <div className="p-4 border rounded-lg">
                                            <div className="flex items-center justify-between mb-3">
                                                <h4 className="font-medium">Объем трафика</h4>
                                                <TrendingUp className="w-5 h-5 text-orange-600"/>
                                            </div>
                                            <div className="space-y-2">
                                                <div className="flex justify-between text-sm">
                                                    <span className="text-gray-600">Период 1:</span>
                                                    <span className="font-medium">1,547 ТС</span>
                                                </div>
                                                <div className="flex justify-between text-sm">
                                                    <span className="text-gray-600">Период 2:</span>
                                                    <span className="font-medium">1,892 ТС</span>
                                                </div>
                                                <Separator/>
                                                <div className="flex justify-between">
                                                    <span className="font-medium">Изменение:</span>
                                                    <Badge className="bg-orange-500">+22.3%</Badge>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="p-4 border rounded-lg">
                                            <div className="flex items-center justify-between mb-3">
                                                <h4 className="font-medium">Средняя скорость</h4>
                                                <Gauge className="w-5 h-5 text-blue-600"/>
                                            </div>
                                            <div className="space-y-2">
                                                <div className="flex justify-between text-sm">
                                                    <span className="text-gray-600">Период 1:</span>
                                                    <span className="font-medium">35.2 км/ч</span>
                                                </div>
                                                <div className="flex justify-between text-sm">
                                                    <span className="text-gray-600">Период 2:</span>
                                                    <span className="font-medium">28.7 км/ч</span>
                                                </div>
                                                <Separator/>
                                                <div className="flex justify-between">
                                                    <span className="font-medium">Изменение:</span>
                                                    <Badge variant="outline"
                                                           className="bg-red-50 text-red-600 border-red-200">-18.5%</Badge>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="p-4 border rounded-lg">
                                            <div className="flex items-center justify-between mb-3">
                                                <h4 className="font-medium">Загруженность</h4>
                                                <BarChart3 className="w-5 h-5 text-purple-600"/>
                                            </div>
                                            <div className="space-y-2">
                                                <div className="flex justify-between text-sm">
                                                    <span className="text-gray-600">Период 1:</span>
                                                    <span className="font-medium">Высокая</span>
                                                </div>
                                                <div className="flex justify-between text-sm">
                                                    <span className="text-gray-600">Период 2:</span>
                                                    <span className="font-medium">Очень высокая</span>
                                                </div>
                                                <Separator/>
                                                <div className="flex justify-between">
                                                    <span className="font-medium">Оценка:</span>
                                                    <Badge className="bg-purple-600">Критическая</Badge>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <Separator/>

                                    <div className="space-y-3">
                                        <h4 className="font-medium">Выводы и рекомендации:</h4>
                                        <ul className="space-y-2 text-sm text-gray-700">
                                            <li className="flex items-start">
                                                <span className="text-orange-500 mr-2">•</span>
                                                <span>Вечерний час пик показывает на 22.3% больше трафика, чем утренний</span>
                                            </li>
                                            <li className="flex items-start">
                                                <span className="text-blue-500 mr-2">•</span>
                                                <span>Средняя скорость в вечернее время снижается на 18.5%, что указывает на образование заторов</span>
                                            </li>
                                            <li className="flex items-start">
                                                <span className="text-green-500 mr-2">•</span>
                                                <span>Рекомендуется оптимизация светофорных циклов для периода 17:00-19:00</span>
                                            </li>
                                            <li className="flex items-start">
                                                <span className="text-purple-500 mr-2">•</span>
                                                <span>Маршруты Б, В и Д испытывают критическую нагрузку в вечернее время</span>
                                            </li>
                                        </ul>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                )
            }
        </div>
    )
}

export {ScenarioFour};