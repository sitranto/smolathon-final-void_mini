"use client"

import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/ui/Card";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/ui/Select";
import {Input} from "@/ui/Input";
import {Button} from "@/ui/Button";
import {Separator} from "@/ui/Separator";
import {generateVehicleTrack} from "@/utils";
import {ScrollArea} from "@/ui/Scroll-area";
import {Badge} from "@/ui/Badge";
import {useMemo, useState} from "react";
import {MapPin, Play} from "lucide-react";

type CoMovementResult = {
    vehicleId: number;
    vehicleNumber: string;
    matchingNodes: number[];
    duration: number; // минут
    startTime: string; // HH:mm
    endTime: string;   // HH:mm
    avgDistance: string; // например, "50м"
};

function ScenarioTwo() {
    const [targetVehicle, setTargetVehicle] = useState<string | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [coMovementResults, setCoMovementResults] = useState<CoMovementResult[]>([]);
    const [minDuration, setMinDuration] = useState(0);
    const [minNodes, setMinNodes] = useState(0);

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

    const filteredCoMovement = useMemo(() => {
        return coMovementResults.filter(item => {
            const durationMatch = item.duration >= minDuration;
            const nodesMatch = item.matchingNodes.length >= minNodes;
            return durationMatch && nodesMatch;
        });
    }, [coMovementResults, minDuration, minNodes]);

    return (
        <div>
            <Card>
                <CardHeader>
                    <CardTitle>Фильтрация результатов совместного движения</CardTitle>
                    <CardDescription>
                        Используйте фильтры для отсеивания случайных совпадений
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="md:col-span-1">
                            <label className="text-sm font-medium mb-2 block">Целевое ТС</label>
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

                        <div>
                            <label className="text-sm font-medium mb-2 block">Мин. длительность (мин)</label>
                            <Input
                                type="number"
                                value={minDuration}
                                onChange={(e) => setMinDuration(Number(e.target.value))}
                                min={0}
                                placeholder="0"
                            />
                        </div>

                        <div>
                            <label className="text-sm font-medium mb-2 block">Мин. узлов графа</label>
                            <Input
                                type="number"
                                value={minNodes}
                                onChange={(e) => setMinNodes(Number(e.target.value))}
                                min={0}
                                placeholder="0"
                                className="py-2"
                            />
                        </div>

                        <div className="flex items-end">
                            <Button
                                type={"button"}
                                className="w-full p-2"
                                onClick={handleAnalyzeCoMovement}
                                disabled={!targetVehicle || isAnalyzing}
                            >
                                <div className="flex items-center justify-center">
                                    <Play className="w-4 h-4 mr-2"/>
                                    Анализ
                                </div>
                            </Button>
                        </div>
                    </div>

                    <Separator/>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="p-4 bg-blue-50 rounded-lg">
                            <div className="text-sm text-gray-600 mb-1">Всего найдено</div>
                            <div className="text-2xl font-bold text-blue-600">{coMovementResults.length}</div>
                        </div>
                        <div className="p-4 bg-green-50 rounded-lg">
                            <div className="text-sm text-gray-600 mb-1">После фильтрации</div>
                            <div className="text-2xl font-bold text-green-600">{filteredCoMovement.length}</div>
                        </div>
                        <div className="p-4 bg-purple-50 rounded-lg">
                            <div className="text-sm text-gray-600 mb-1">Отфильтровано</div>
                            <div className="text-2xl font-bold text-purple-600">
                                {coMovementResults.length - filteredCoMovement.length}
                            </div>
                        </div>
                        <div className="p-4 bg-orange-50 rounded-lg">
                            <div className="text-sm text-gray-600 mb-1">Эффективность</div>
                            <div className="text-2xl font-bold text-orange-600">
                                {coMovementResults.length > 0
                                    ? Math.round((filteredCoMovement.length / coMovementResults.length) * 100)
                                    : 0}%
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <div className="grid lg:grid-cols-2 gap-6 pt-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Результаты без фильтрации</CardTitle>
                        <CardDescription>Все найденные случаи совместного движения</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ScrollArea className="h-96">
                            <div className="space-y-2">
                                {coMovementResults.map((result, idx) => (
                                    <div key={idx} className="p-3 border rounded-lg bg-gray-50">
                                        <div className="flex items-center justify-between mb-1">
                                            <span className="font-medium text-sm">{result.vehicleNumber}</span>
                                            <div className="flex gap-2">
                                                <Badge variant="outline">{result.duration} мин</Badge>
                                                <Badge
                                                    variant="outline">{result.matchingNodes.length} узлов</Badge>
                                            </div>
                                        </div>
                                        <div className="text-xs text-gray-600">
                                            {result.startTime} - {result.endTime}
                                        </div>
                                    </div>
                                ))}
                                {coMovementResults.length === 0 && (
                                    <div className="text-center text-gray-400 py-8">
                                        Запустите анализ
                                    </div>
                                )}
                            </div>
                        </ScrollArea>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>После применения фильтров</CardTitle>
                        <CardDescription>Только существенные случаи</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ScrollArea className="h-96">
                            <div className="space-y-2">
                                {filteredCoMovement.map((result, idx) => (
                                    <div key={idx}
                                         className="p-3 border rounded-lg bg-green-50 border-green-200">
                                        <div className="flex items-center justify-between mb-1">
                                            <span className="font-medium text-sm">{result.vehicleNumber}</span>
                                            <div className="flex gap-2">
                                                <Badge className="bg-green-600">{result.duration} мин</Badge>
                                                <Badge
                                                    className="bg-green-600">{result.matchingNodes.length} узлов</Badge>
                                            </div>
                                        </div>
                                        <div className="text-xs text-gray-600 mb-2">
                                            {result.startTime} - {result.endTime}
                                        </div>
                                        <div className="text-xs text-gray-700">
                                            Узлы: {result.matchingNodes.join(", ")}
                                        </div>
                                    </div>
                                ))}
                                {filteredCoMovement.length === 0 && coMovementResults.length > 0 && (
                                    <div className="text-center text-gray-400 py-8">
                                        Нет результатов, соответствующих фильтрам
                                    </div>
                                )}
                                {coMovementResults.length === 0 && (
                                    <div className="text-center text-gray-400 py-8">
                                        Запустите анализ
                                    </div>
                                )}
                            </div>
                        </ScrollArea>
                    </CardContent>
                </Card>
            </div>

            <div className=" pt-6 gap-6">
                {/* Карта */}
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle className="flex items-center">
                            <MapPin className="w-5 h-5 mr-2"/>
                            Визуализация треков на карте
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div
                            className="relative w-full h-96 bg-gradient-to-br from-green-50 to-blue-50 rounded-lg border overflow-hidden">
                            {/* Схематичная карта */}
                            <svg className="w-full h-full" viewBox="0 0 100 100">
                                {/* Дороги */}
                                <line x1="0" y1="30" x2="100" y2="30" stroke="#cbd5e1" strokeWidth="0.5"/>
                                <line x1="0" y1="40" x2="100" y2="40" stroke="#94a3b8" strokeWidth="0.8"/>
                                <line x1="0" y1="50" x2="100" y2="50" stroke="#64748b" strokeWidth="1"/>
                                <line x1="30" y1="0" x2="30" y2="100" stroke="#cbd5e1" strokeWidth="0.5"/>
                                <line x1="45" y1="0" x2="45" y2="100" stroke="#94a3b8" strokeWidth="0.8"/>
                                <line x1="60" y1="0" x2="60" y2="100" stroke="#64748b" strokeWidth="1"/>
                            </svg>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

export {ScenarioTwo};