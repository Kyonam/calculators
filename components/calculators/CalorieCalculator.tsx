"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export function CalorieCalculator() {
    const [weight, setWeight] = useState("");
    const [minutes, setMinutes] = useState("");
    const [met, setMet] = useState("5.0"); // 보통 걷기/조깅 등 임의 기본값
    const [result, setResult] = useState<{ calories: number } | null>(null);

    const calculateCalories = () => {
        const w = parseFloat(weight);
        const m = parseFloat(minutes);
        const metVal = parseFloat(met);

        if (w > 0 && m > 0 && metVal > 0) {
            const hours = m / 60;
            const calc = metVal * w * hours * 1.05;

            setResult({
                calories: calc
            });
        }
    };

    return (
        <div className="space-y-4 max-w-sm">
            <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="cal_weight">체중 (kg)</Label>
                        <Input
                            id="cal_weight"
                            type="number"
                            placeholder="예: 70"
                            value={weight}
                            onChange={(e) => setWeight(e.target.value)}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="cal_minutes">운동 시간 (분)</Label>
                        <Input
                            id="cal_minutes"
                            type="number"
                            placeholder="예: 60"
                            value={minutes}
                            onChange={(e) => setMinutes(e.target.value)}
                        />
                    </div>
                </div>
                <div className="space-y-2">
                    <div className="flex justify-between">
                        <Label htmlFor="cal_met">운동 강도 (MET)</Label>
                        <span className="text-xs text-zinc-500">걷기 3.8 / 자전거 8.0</span>
                    </div>
                    <Input
                        id="cal_met"
                        type="number"
                        placeholder="입력 (예: 5.0)"
                        value={met}
                        onChange={(e) => setMet(e.target.value)}
                    />
                </div>
            </div>
            <Button onClick={calculateCalories} className="w-full">소모 칼로리 계산</Button>

            {result && (
                <div className="p-4 bg-primary/5 rounded-lg border border-primary/20 text-center">
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-1">예상 소모 칼로리</p>
                    <p className="text-3xl font-bold text-primary flex items-center justify-center gap-1">
                        {Math.round(result.calories).toLocaleString()} <span className="text-lg font-normal">kcal</span>
                    </p>
                </div>
            )}
        </div>
    );
}
