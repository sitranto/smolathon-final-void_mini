"use client"

import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/ui/Card";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/ui/Select";
import {Button} from "@/ui/Button";
import {ScrollArea} from "@/ui/Scroll-area";
import {Badge} from "@/ui/Badge";
import {Map} from "@/components/Map";
import {Clock, GitBranch, Play, Route, Timer} from "lucide-react";
import {useEffect, useState} from "react";
import {CompanionsData} from "@/types/main";
import {getAllCarCompanions, getAllCarsIds} from "@/api/SensorDataService/service";

function ScenarioOne() {
    const [companions, setCompanions] = useState<CompanionsData[] | undefined>(undefined);
    const [targetVehicle, setTargetVehicle] = useState<string | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [vehicles, setVehicles] = useState<string[]>([]);

    useEffect(() => {
        getAllCarsIds().then(res => {
            setVehicles(res);
        })
    }, []);

    useEffect(() => {
        if (isAnalyzing) {
            getAllCarCompanions(targetVehicle!).then(res => {
                setCompanions(res);
            })
        }
    }, [isAnalyzing]);

    const handleAnalyzeCoMovement = () => {
        if (!targetVehicle) return;

        setIsAnalyzing(true);
        setTimeout(() => {
            setIsAnalyzing(false);
        }, 1000);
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
                                        {vehicles.map(vehicle => (
                                            <SelectItem key={vehicle} value={vehicle}>
                                                {vehicle}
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
                <div className="md:col-span-2">
                    <Map companions={companions} />
                </div>

                {/* Результаты */}
                <Card>
                    <CardHeader>
                        <CardTitle>Результаты анализа</CardTitle>
                        <CardDescription>
                            Найдено случаев: {companions?.length || 0}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ScrollArea className="h-80">
                            {companions?.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full text-gray-400">
                                    <GitBranch className="w-12 h-12 mb-2"/>
                                    <p className="text-sm">Запустите анализ</p>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {companions?.map((result, idx) => (
                                        <div key={idx}
                                             className="p-3 border rounded-lg bg-blue-50/50 border-blue-200">
                                            <div className="flex items-center justify-between mb-2">
                                                        <span
                                                            className="font-medium text-sm">{result.companionCarId}</span>
                                                <Badge variant="outline" className="bg-white">
                                                    {result.matchedNodesCount} узлов
                                                </Badge>
                                            </div>

                                            <div className="space-y-1 text-xs text-gray-600">
                                                <div className="flex items-center justify-between">
                              <span className="flex items-center">
                                <Clock className="w-3 h-3 mr-1"/>
                                Время:
                              </span>
                                                    <span>{new Date(result.startTime).toLocaleTimeString()} - {new Date(result.endTime).toLocaleTimeString()}</span>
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
                                                    <span>{result.matchedSensorIds.join(", ")}</span>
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