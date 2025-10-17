"use client"

import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/ui/Card";
import {Button} from "@/ui/Button";
import {Separator} from "@/ui/Separator";
import {Badge} from "@/ui/Badge";
import {BarChart3, Gauge, TrendingUp} from "lucide-react";
import {useEffect, useState, useMemo} from "react";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/ui/Select";
import {Map} from "@/components/Map";
import {getCompareData} from "@/api/SensorDataService/service";
import {CompareData} from "@/types/main";

function ScenarioFour() {
    const [period1From, setPeriod1From] = useState("08:00");
    const [period1To, setPeriod1To] = useState("10:00");
    const [period2From, setPeriod2From] = useState("17:00");
    const [period2To, setPeriod2To] = useState("19:00");
    const [comparisonMode, setComparisonMode] = useState(false);
    const [comparisonData, setComparisonData] = useState<CompareData[] | undefined>(undefined);

    // Запрос данных только при включении сравнения и изменении временных периодов
    useEffect(() => {
        if (!comparisonMode) return;

        getCompareData(
            { from: `2025-10-15T${period1From}:00Z`, to: `2025-10-15T${period1To}:00Z` },
            { from: `2025-10-15T${period2From}:00Z`, to: `2025-10-15T${period2To}:00Z` }
        ).then(res => {
            setComparisonData(res);
        });
    }, [comparisonMode, period1From, period1To, period2From, period2To]);

    // Функция для безопасного расчёта изменения
    const safePercentChange = (newVal: number, oldVal: number): number => {
        if (oldVal === 0) {
            return 0; // или 100, если хотите показать рост с 0
        }
        return Math.round(((newVal - oldVal) / oldVal) * 100);
    };

    // Расчёт статистики
    const stats = useMemo(() => {
        if (!comparisonData) return null;

        const period1TotalCars = comparisonData.reduce((sum, item) => sum + item.first.carsCount, 0);
        const period1AvgSpeed = comparisonData.reduce((sum, item) => sum + item.first.averageSpeed, 0) / comparisonData.length;

        const period2TotalCars = comparisonData.reduce((sum, item) => sum + item.second.carsCount, 0);
        const period2AvgSpeed = comparisonData.reduce((sum, item) => sum + item.second.averageSpeed, 0) / comparisonData.length;

        return {
            period1: {
                totalCars: period1TotalCars,
                avgSpeed: period1AvgSpeed,
            },
            period2: {
                totalCars: period2TotalCars,
                avgSpeed: period2AvgSpeed,
            }
        };
    }, [comparisonData]);

// Расчёт изменений
    const changeCars = stats ? safePercentChange(stats.period2.totalCars, stats.period1.totalCars) : 0;
    const changeSpeed = stats ? safePercentChange(stats.period2.avgSpeed, stats.period1.avgSpeed) : 0;

// Оценка загруженности (примерная логика)
    const getLoadLevel = (cars: number) => {
        if (cars > 1800) return "Критическая";
        if (cars > 1500) return "Очень высокая";
        if (cars > 1200) return "Высокая";
        return "Средняя";
    };

    const loadLevel1 = stats ? getLoadLevel(stats.period1.totalCars) : "—";
    const loadLevel2 = stats ? getLoadLevel(stats.period2.totalCars) : "—";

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
                        <Button type={"button"} onClick={() => setComparisonMode(!comparisonMode)} className="p-2.5">
                            <div className="flex justify-center items-center">
                                <BarChart3 className="w-4 h-4 mr-2"/>
                                {comparisonMode ? "Обновить" : "Запустить"} сравнение
                            </div>
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {comparisonMode && comparisonData && (
                <div className="pt-6 space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                        {/* Период 1 */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center">
                                    <div className="w-3 h-3 rounded bg-blue-500 mr-2"></div>
                                    Период 1: {period1From} - {period1To}
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="mb-4">
                                    <Map routes={comparisonData.map(obj => [obj.sensorFrom, obj.sensorTo])}/>
                                </div>

                                <Separator/>

                                <div className="grid grid-cols-3 gap-3">
                                    <div className="text-center">
                                        <div className="text-sm text-gray-600">Всего ТС</div>
                                        <div className="text-xl font-bold text-blue-600">{stats?.period1.totalCars || 0}</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-sm text-gray-600">Интенсивность</div>
                                        <div className="text-xl font-bold text-blue-600">{stats?.period1.totalCars || 0} ТС/ч</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-sm text-gray-600">Ср. скорость</div>
                                        <div className="text-xl font-bold text-blue-600">{stats?.period1.avgSpeed.toFixed(1) || 0} км/ч</div>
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
                                <div className="mb-4">
                                    <Map routes={comparisonData.map(obj => [obj.sensorFrom, obj.sensorTo])}/>
                                </div>

                                <Separator/>

                                <div className="grid grid-cols-3 gap-3">
                                    <div className="text-center">
                                        <div className="text-sm text-gray-600">Всего ТС</div>
                                        <div className="text-xl font-bold text-orange-600">{stats?.period2.totalCars || 0}</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-sm text-gray-600">Интенсивность</div>
                                        <div className="text-xl font-bold text-orange-600">{stats?.period2.totalCars || 0} ТС/ч</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-sm text-gray-600">Ср. скорость</div>
                                        <div className="text-xl font-bold text-orange-600">{stats?.period2.avgSpeed.toFixed(1) || 0} км/ч</div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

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
                                        <TrendingUp className={`w-5 h-5 ${changeCars >= 0 ? 'text-green-600' : 'text-red-600'}`}/>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-600">Период 1:</span>
                                            <span className="font-medium">{stats?.period1.totalCars || 0} ТС</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-600">Период 2:</span>
                                            <span className="font-medium">{stats?.period2.totalCars || 0} ТС</span>
                                        </div>
                                        <Separator/>
                                        <div className="flex justify-between">
                                            <span className="font-medium">Изменение:</span>
                                            <Badge className={`px-2 py-0.5 ${changeCars >= 0 ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
                                                {changeCars >= 0 ? '+' : ''}{changeCars}%
                                            </Badge>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-4 border rounded-lg">
                                    <div className="flex items-center justify-between mb-3">
                                        <h4 className="font-medium">Средняя скорость</h4>
                                        <Gauge className={`w-5 h-5 ${changeSpeed <= 0 ? 'text-red-600' : 'text-green-600'}`}/>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-600">Период 1:</span>
                                            <span className="font-medium">{stats?.period1.avgSpeed.toFixed(1) || 0} км/ч</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-600">Период 2:</span>
                                            <span className="font-medium">{stats?.period2.avgSpeed.toFixed(1) || 0} км/ч</span>
                                        </div>
                                        <Separator/>
                                        <div className="flex justify-between">
                                            <span className="font-medium">Изменение:</span>
                                            <Badge className={`px-2 py-0.5 ${changeSpeed <= 0 ? 'bg-red-500 text-white' : 'bg-green-500 text-white'}`}>
                                                {changeSpeed >= 0 ? '+' : ''}{changeSpeed}%
                                            </Badge>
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
                                            <span className="font-medium">{loadLevel1}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-600">Период 2:</span>
                                            <span className="font-medium">{loadLevel2}</span>
                                        </div>
                                        <Separator/>
                                        <div className="flex justify-between">
                                            <span className="font-medium">Оценка:</span>
                                            <Badge className={`px-2 py-0.5 ${
                                                loadLevel2 === 'Критическая' ? 'bg-purple-600 text-white' :
                                                    loadLevel2 === 'Очень высокая' ? 'bg-red-500 text-white' :
                                                        loadLevel2 === 'Высокая' ? 'bg-yellow-500 text-black' :
                                                            'bg-green-500 text-white'
                                            }`}>
                                                {loadLevel2}
                                            </Badge>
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
                                        <span>Вечерний час пик показывает на {Math.abs(changeCars)}% больше трафика, чем утренний</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-blue-500 mr-2">•</span>
                                        <span>Средняя скорость в вечернее время снижается на {Math.abs(changeSpeed)}%, что указывает на образование заторов</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-green-500 mr-2">•</span>
                                        <span>Рекомендуется оптимизация светофорных циклов для периода {period2From}–{period2To}</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-purple-500 mr-2">•</span>
                                        <span>Маршруты испытывают критическую нагрузку в вечернее время</span>
                                    </li>
                                </ul>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
    );
}

export { ScenarioFour };