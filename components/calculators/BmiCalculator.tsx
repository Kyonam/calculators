"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export function BmiCalculator() {
    const [height, setHeight] = useState("");
    const [weight, setWeight] = useState("");
    const [result, setResult] = useState<{ bmi: number; status: string } | null>(null);

    const calculateBmi = () => {
        const h = parseFloat(height) / 100;
        const w = parseFloat(weight);
        if (h > 0 && w > 0) {
            const bmi = w / (h * h);
            let status = "";
            if (bmi < 18.5) status = "저체중";
            else if (bmi < 23) status = "정상";
            else if (bmi < 25) status = "과체중";
            else status = "비만";

            setResult({ bmi: Math.round(bmi * 10) / 10, status });
        }
    };

    return (
        <div className="space-y-4 max-w-sm">
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="height">신장 (cm)</Label>
                    <Input
                        id="height"
                        type="number"
                        placeholder="예: 175"
                        value={height}
                        onChange={(e) => setHeight(e.target.value)}
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="weight">몸무게 (kg)</Label>
                    <Input
                        id="weight"
                        type="number"
                        placeholder="예: 70"
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                    />
                </div>
            </div>
            <Button onClick={calculateBmi} className="w-full">계산하기</Button>

            {result && (
                <div className="p-4 bg-primary/5 rounded-lg border border-primary/20 text-center">
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-1">상태: <strong className="text-primary">{result.status}</strong></p>
                    <p className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 flex items-center justify-center gap-2">
                        BMI {result.bmi}
                    </p>
                </div>
            )}
        </div>
    );
}
