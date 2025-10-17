"use client"

import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/ui/Card";
import {Button} from "@/ui/Button";
import {Separator} from "@/ui/Separator";
import {Badge} from "@/ui/Badge";
import {BarChart3, Gauge, TrendingUp} from "lucide-react";
import {useEffect, useState} from "react";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/ui/Select";
import {Map} from "@/components/Map";
import {getCompareData} from "@/api/SensorDataService/service";
import {CompareData} from "@/types/main";

function ScenarioFour() {
    const [period1From, setPeriod1From] = useState("2025-10-15T08:00:00Z");
    const [period1To, setPeriod1To] = useState("2025-10-15T10:00:00Z");
    const [period2From, setPeriod2From] = useState("2025-10-15T17:00:00Z");
    const [period2To, setPeriod2To] = useState("2025-10-15T19:00:00Z");
    const [comparisonMode, setComparisonMode] = useState(false);
    const [comparisonData, setComparisonData] = useState<CompareData[] | undefined>(undefined);

    useEffect(() => {
        getCompareData({from: period1From, to: period1To}, {from: period1From, to: period2From})
            .then(res => {
                setComparisonData(res);
            })
    }, [comparisonMode]);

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
                                    <div className="md:col-span-2">
                                        <Map routes={comparisonData?.map(obj => [obj.sensorFrom, obj.sensorTo])}/>
                                    </div>

                                    <Separator/>

                                    <div className="grid grid-cols-3 gap-3">
                                        <div className="text-center">
                                            <div className="text-sm text-gray-600">Всего ТС</div>
                                            <div className="text-xl font-bold text-blue-600">
                                                {
                                                    comparisonData?.map(obj => obj.first.carsCount)
                                                        .reduce((a, b) => a + b)
                                                }
                                            </div>
                                        </div>
                                        <div className="text-center">
                                            <div className="text-sm text-gray-600">Интенсивность</div>
                                            <div className="text-xl font-bold text-blue-600">
                                                {
                                                    comparisonData?.map(obj => obj.first.averageSpeed)
                                                        .reduce((a, b) => a + b)
                                                }
                                                ТС/ч
                                            </div>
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
                                    <div className="md:col-span-2">
                                        <Map routes={comparisonData?.map(obj => [obj.sensorFrom, obj.sensorTo])}/>
                                    </div>

                                    <Separator/>

                                    <div className="grid grid-cols-3 gap-3">
                                        <div className="text-center">
                                            <div className="text-sm text-gray-600">Всего ТС</div>
                                            <div className="text-xl font-bold text-orange-600">
                                                {
                                                    comparisonData?.map(obj => obj.second.carsCount)
                                                        .reduce((a, b) => a + b)
                                                }
                                            </div>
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