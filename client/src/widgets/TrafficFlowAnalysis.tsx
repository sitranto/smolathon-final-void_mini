"use client"

import {useState, useEffect} from 'react';
import {Tabs, TabsContent, TabsList, TabsTrigger} from "@/ui/Tabs";
import {ScenarioOne} from "@/components/ScenarioOne";
import {ScenarioTwo} from "@/components/ScenarioTwo";
import {ScenarioThree} from "@/components/ScenarioThree";
import {ScenarioFour} from "@/components/ScenarioFour";


function TrafficFlowAnalysis() {
    const [selectedScenario, setSelectedScenario] = useState('scenario1');
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkIsMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };
        checkIsMobile();
        window.addEventListener('resize', checkIsMobile);
        return () => window.removeEventListener('resize', checkIsMobile);
    }, []);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">

            <Tabs value={selectedScenario} onValueChange={setSelectedScenario}>
                {/* Адаптивная навигация */}
                <div className="mb-6 flex justify-center">
                    {isMobile ? (
                        <select
                            value={selectedScenario}
                            onChange={(e) => setSelectedScenario(e.target.value)}
                            className="w-full p-2 text-black font-medium bg-white border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                        >
                            <option value="scenario1">Совместное движение</option>
                            <option value="scenario2">Фильтрация</option>
                            <option value="scenario3">Загруженные маршруты</option>
                            <option value="scenario4">Сравнение периодов</option>
                        </select>
                    ) : (
                        <TabsList className="flex justify-center bg-gray-200 rounded-full p-2 gap-2">
                            <TabsTrigger
                                value="scenario1"
                                className="min-w-max py-3.5 px-6 text-sm font-medium !text-black rounded-full !border transition-colors duration-200 data-[state=active]:!bg-white"
                            >
                                Совместное движение
                            </TabsTrigger>
                            <TabsTrigger
                                value="scenario2"
                                className="min-w-max py-3.5 px-6 text-sm font-medium !text-black rounded-full !border transition-colors duration-200 data-[state=active]:!bg-white"
                            >
                                Фильтрация
                            </TabsTrigger>
                            <TabsTrigger
                                value="scenario3"
                                className="min-w-max py-3.5 px-6 text-sm font-medium !text-black rounded-full !border transition-colors duration-200 data-[state=active]:!bg-white"
                            >
                                Загруженные маршруты
                            </TabsTrigger>
                            <TabsTrigger
                                value="scenario4"
                                className="min-w-max py-3.5 px-6 text-sm font-medium !text-black rounded-full !border transition-colors duration-200 data-[state=active]:!bg-white"
                            >
                                Сравнение периодов
                            </TabsTrigger>
                        </TabsList>
                    )}
                </div>


                {/* Сценарий 1: Базовый анализ совместного движения */}
                <TabsContent value="scenario1" className="space-y-6">
                    <ScenarioOne/>
                </TabsContent>

                {/* Сценарий 2: Анализ с фильтрацией */}
                <TabsContent value="scenario2" className="space-y-6">
                    <ScenarioTwo/>
                </TabsContent>

                {/* Сценарий 3: Загруженные маршруты */}
                <TabsContent value="scenario3" className="space-y-6">
                    <ScenarioThree/>
                </TabsContent>

                {/* Сценарий 4: Сравнение периодов */}
                <TabsContent value="scenario4" className="space-y-6">
                    <ScenarioFour/>
                </TabsContent>
            </Tabs>
        </div>
    );
}

export default TrafficFlowAnalysis
