"use client"

import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/ui/Card";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/ui/Select";
import {Input} from "@/ui/Input";
import {Button} from "@/ui/Button";
import {ScrollArea} from "@/ui/Scroll-area";
import {Badge} from "@/ui/Badge";
import {useEffect, useState} from "react";
import {Play} from "lucide-react";
import {Map} from "@/components/Map";
import {getAllCarCompanions, getAllCarsIds} from "@/api/SensorDataService/service";
import {CompanionsData} from "@/types/main";

function ScenarioTwo() {
    const [targetVehicle, setTargetVehicle] = useState<string | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [minDuration, setMinDuration] = useState(0);
    const [minNodes, setMinNodes] = useState(0);
    const [vehicles, setVehicles] = useState<string[]>([]);
    const [companions, setCompanions] = useState<CompanionsData[] | undefined>(undefined);

    useEffect(() => {
        getAllCarsIds().then(res => {
            setVehicles(res);
        })
    }, []);

    useEffect(() => {
        if (isAnalyzing) {
            getAllCarCompanions(targetVehicle!, minNodes, minDuration).then(res => {
                setCompanions(res);
            })
            setIsAnalyzing(!isAnalyzing);
        }
    }, [isAnalyzing]);

    const handleAnalyzeCoMovement = () => {
        if (!targetVehicle) return;
        setIsAnalyzing(true);
    };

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
                                        {vehicles.map(vehicle => (
                                            <SelectItem key={vehicle} value={vehicle}>
                                                {vehicle}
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
                </CardContent>
            </Card>

            <div className="grid lg:grid-cols-3 gap-6 pt-6">
                <div className="md:col-span-2">
                    <Map routes={companions?.map(obj => obj.matchedSensorIds)} />
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Результаты анализа</CardTitle>
                        <CardDescription>
                            Найдено случаев: {companions?.length || 0}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ScrollArea className="h-80">
                            <div className="space-y-2">
                                {companions?.map((result, idx) => (
                                    <div key={idx}
                                         className="p-3 border rounded-lg bg-green-50 border-green-200">
                                        <div className="flex items-center justify-between mb-1">
                                            <span className="font-medium text-sm">{result.targetCarId}</span>
                                            <div className="flex gap-2">
                                                <Badge className="bg-green-600">{result.duration} мин</Badge>
                                                <Badge
                                                    className="bg-green-600">{result.matchedNodesCount} узлов</Badge>
                                            </div>
                                        </div>
                                        <div className="text-xs text-gray-600 mb-2">
                                            {new Date(result.startTime).toLocaleTimeString()} - {new Date(result.endTime).toLocaleTimeString()}
                                        </div>
                                        <div className="text-xs text-gray-700">
                                            Узлы: {result.matchedSensorIds.join(", ")}
                                        </div>
                                    </div>
                                ))}

                                {companions?.length === 0 && (
                                    <div className="text-center text-gray-400 py-8">
                                        Запустите анализ
                                    </div>
                                )}
                            </div>
                        </ScrollArea>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

export {ScenarioTwo};