"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export function ReserveForcesCalculator() {
    const [dischargeYear, setDischargeYear] = useState("");
    const [result, setResult] = useState<{ yearOffset: number; status: string } | null>(null);

    const calculateStatus = () => {
        const d = parseInt(dischargeYear);
        const currentYear = new Date().getFullYear();

        if (d > 1900 && d <= currentYear) {
            const offset = currentYear - d;
            let status = "";

            if (offset === 0) status = "전역 당해 연도 (훈련장 참석 없음)";
            else if (offset >= 1 && offset <= 4) status = "예비군 1~4년 차 (동원/동미참 훈련)";
            else if (offset >= 5 && offset <= 6) status = "예비군 5~6년 차 (기본/작계 훈련)";
            else if (offset >= 7 && offset <= 8) status = "예비군 7~8년 차 (훈련 없음, 대기)";
            else status = "민방위 편성 대상";

            setResult({
                yearOffset: offset,
                status: status
            });
        }
    };

    return (
        <div className="space-y-4 max-w-sm">
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="discharge_year">전역 연도 (YYYY)</Label>
                    <Input
                        id="discharge_year"
                        type="number"
                        placeholder="예: 2021"
                        value={dischargeYear}
                        onChange={(e) => setDischargeYear(e.target.value)}
                    />
                </div>
            </div>
            <Button onClick={calculateStatus} className="w-full">훈련 대상 조회</Button>

            {result && (
                <div className="p-4 bg-primary/5 rounded-lg border border-primary/20 space-y-2">
                    <div className="flex justify-between items-center text-sm mb-2">
                        <span className="text-zinc-600 dark:text-zinc-400">현재 연차</span>
                        <span className="font-semibold px-2 py-1 bg-primary/10 rounded-full text-primary">{result.yearOffset}년 차</span>
                    </div>
                    <div className="text-center pt-2 border-t border-primary/20">
                        <span className="font-bold text-lg text-primary">{result.status}</span>
                    </div>
                </div>
            )}
        </div>
    );
}
