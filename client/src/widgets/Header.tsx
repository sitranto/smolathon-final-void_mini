"use client";

import {ArrowLeft, Shield} from "lucide-react";
import {Button} from "@/ui/Button";
import {useRouter} from "next/navigation";

function Header() {
    const {replace} = useRouter();

    return (
        <div className="mb-6">
            <header className="bg-white shadow-sm border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16 sm:h-16">
                        <div className="flex items-center space-x-2 sm:space-x-3">
                            <div
                                className="w-7 h-7 sm:w-8 sm:h-8 bg-primary rounded-lg flex items-center justify-center">
                                <Shield className="h-4 w-4 sm:h-5 sm:w-5 text-white"/>
                            </div>

                            <div>
                                <h1 className="text-lg sm:text-xl font-bold text-gray-900">
                                    Анализ транспортных потоков
                                </h1>
                                <p className="text-xs sm:text-sm text-gray-600 hidden xs:block sm:block">
                                    Интерактивный инструмент для анализа движения транспортных средств и выявления
                                    закономерностей
                                </p>
                            </div>
                        </div>

                        <Button
                            type="button"
                            onClick={() => {
                                document.cookie = `token=; path=/`;
                                replace('/');
                            }}
                            className="!border !border-border !bg-white !text-black hover:!bg-gray-200 py-1.5 px-2.5"
                        >
                            <div className="flex items-center justify-center">
                                <ArrowLeft className="h-4 w-4 mr-2"/>
                                <div className="hidden">
                                    Назад
                                </div>
                            </div>
                        </Button>
                    </div>
                </div>
            </header>
        </div>
    );
}

export {Header};