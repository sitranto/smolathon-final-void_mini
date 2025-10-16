"use client"

import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/ui/Card";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/ui/Select";
import {Button} from "@/ui/Button";
import {ScrollArea} from "@/ui/Scroll-area";
import {Badge} from "@/ui/Badge";
import {generateVehicleTrack} from "@/utils";
import {Map} from "@/components/Map";
import {Clock, GitBranch, Play, Route, Timer} from "lucide-react";
import {useState} from "react";

type CoMovementResult = {
    vehicleId: number;
    vehicleNumber: string;
    matchingNodes: number[];
    duration: number; // минут
    startTime: string; // HH:mm
    endTime: string;   // HH:mm
    avgDistance: string; // например, "50м"
};

function ScenarioOne() {
    const [targetVehicle, setTargetVehicle] = useState<string | null>(null);
    const [coMovementResults, setCoMovementResults] = useState<CoMovementResult[]>([]);
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    // Моковые данные: транспортные средства
    const vehiclesData = [
        {number: "А123БВ67"},
        {number: "В456ГД67"},
        {number: "С789ЕЖ67"},
        {number: "К111МН67"},
        {number: "М222ОП67"},
        {number: "Н333РС67"},
        {number: "О444ТУ67"},
        {number: "П555ФХ67"},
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

    // Моковые данные: совместное движение
    function generateCoMovementData(targetVehicleId: string) {
        const baseTime = new Date('2025-10-16T10:00:00');
        const targetTrack = generateVehicleTrack(targetVehicleId, baseTime);

        return [
            {
                vehicleId: 2,
                vehicleNumber: "В456ГД67",
                matchingNodes: [1, 2, 3],
                duration: 12, // минут
                startTime: "10:00",
                endTime: "10:12",
                avgDistance: "50м"
            },
            {
                vehicleId: 4,
                vehicleNumber: "К111МН67",
                matchingNodes: [2, 3, 7],
                duration: 15,
                startTime: "10:05",
                endTime: "10:20",
                avgDistance: "35м"
            },
            {
                vehicleId: 7,
                vehicleNumber: "О444ТУ67",
                matchingNodes: [1, 2, 3, 7, 10],
                duration: 25,
                startTime: "10:00",
                endTime: "10:25",
                avgDistance: "25м"
            },
            {
                vehicleId: 5,
                vehicleNumber: "М222ОП67",
                matchingNodes: [3, 7],
                duration: 8,
                startTime: "10:10",
                endTime: "10:18",
                avgDistance: "60м"
            }
        ];
    }

    const handleAnalyzeCoMovement = () => {
        if (!targetVehicle) return;

        setIsAnalyzing(true);
        setTimeout(() => {
            const results = generateCoMovementData(targetVehicle);
            setCoMovementResults(results);
            setIsAnalyzing(false);
        }, 1000);
    };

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
                    <CardTitle>Анализ совместного движения транспортных средств</CardTitle>
                    <CardDescription>
                        Выберите целевое транспортное средство для поиска ТС, движущихся с ним совместно
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="md:col-span-2">
                            <label className="text-sm font-medium mb-2 block">Целевое транспортное
                                средство</label>
                            <div className="!border !border-gray-200 !rounded-md">
                                <Select value={targetVehicle?.toString()}
                                        onValueChange={(value) => setTargetVehicle(value)}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Выберите транспортное средство"/>
                                    </SelectTrigger>
                                    <SelectContent>
                                        {vehiclesData.map(vehicle => (
                                            <SelectItem key={vehicle.number} value={vehicle.number}>
                                                {vehicle.number}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        <div className="flex items-end">
                            <Button
                                type={"button"}
                                className="w-full p-2.5"
                                onClick={handleAnalyzeCoMovement}
                                disabled={!targetVehicle || isAnalyzing}
                            >
                                <div className="flex items-center justify-center">
                                    <Play className="w-4 h-4 mr-2"/>
                                    {isAnalyzing ? "Анализ..." : "Запустить анализ"}
                                </div>
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <div className="grid lg:grid-cols-3 pt-6 gap-6">
                {/* Карта */}
                <div className="md:col-span-2">
                    <Map/>
                </div>

                {/* Результаты */}
                <Card>
                    <CardHeader>
                        <CardTitle>Результаты анализа</CardTitle>
                        <CardDescription>
                            Найдено случаев: {coMovementResults.length}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ScrollArea className="h-80">
                            {coMovementResults.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full text-gray-400">
                                    <GitBranch className="w-12 h-12 mb-2"/>
                                    <p className="text-sm">Запустите анализ</p>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {coMovementResults.map((result, idx) => (
                                        <div key={idx}
                                             className="p-3 border rounded-lg bg-blue-50/50 border-blue-200">
                                            <div className="flex items-center justify-between mb-2">
                                                        <span
                                                            className="font-medium text-sm">{result.vehicleNumber}</span>
                                                <Badge variant="outline" className="bg-white">
                                                    {result.matchingNodes.length} узлов
                                                </Badge>
                                            </div>

                                            <div className="space-y-1 text-xs text-gray-600">
                                                <div className="flex items-center justify-between">
                              <span className="flex items-center">
                                <Clock className="w-3 h-3 mr-1"/>
                                Время:
                              </span>
                                                    <span>{result.startTime} - {result.endTime}</span>
                                                </div>
                                                <div className="flex items-center justify-between">
                              <span className="flex items-center">
                                <Timer className="w-3 h-3 mr-1"/>
                                Длительность:
                              </span>
                                                    <span className="font-medium">{result.duration} мин</span>
                                                </div>
                                                <div className="flex items-center justify-between">
                              <span className="flex items-center">
                                <Route className="w-3 h-3 mr-1"/>
                                Совпадающие узлы:
                              </span>
                                                    <span>{result.matchingNodes.join(", ")}</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </ScrollArea>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}

export {ScenarioOne}