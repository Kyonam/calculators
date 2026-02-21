"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export function SeveranceCalculator() {
    const [avgWage, setAvgWage] = useState("");
    const [days, setDays] = useState("");
    const [result, setResult] = useState<{ severance: number } | null>(null);

    const calculateSeverance = () => {
        const w = parseFloat(avgWage.replace(/,/g, ""));
        const d = parseInt(days);

        if (w > 0 && d >= 365) {
            const sev = w * 30 * (d / 365);

            setResult({
                severance: sev
            });
        } else if (d > 0 && d < 365) {
            alert("재직일수가 365일(1년) 이상이어야 퇴직금 지급 대상입니다.");
        }
    };

    return (
        <div className="space-y-4 max-w-sm">
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="avg_wage">1일 평균임금 (원)</Label>
                    <Input
                        id="avg_wage"
                        type="number"
                        placeholder="예: 100000"
                        value={avgWage}
                        onChange={(e) => setAvgWage(e.target.value)}
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="work_days">재직일수 (일)</Label>
                    <Input
                        id="work_days"
                        type="number"
                        placeholder="예: 1095"
                        value={days}
                        onChange={(e) => setDays(e.target.value)}
                    />
                </div>
            </div>
            <Button onClick={calculateSeverance} className="w-full">예상 퇴직금 계산</Button>

            {result && (
                <div className="p-4 bg-primary/5 rounded-lg border border-primary/20 space-y-2">
                    <div className="flex justify-between text-base font-bold text-primary">
                        <span>예상 퇴직금 (세전)</span>
                        <span>{Math.round(result.severance).toLocaleString()}원</span>
                    </div>
                </div>
            )}
        </div>
    );
}
