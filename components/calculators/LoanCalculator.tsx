"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export function LoanCalculator() {
    const [principal, setPrincipal] = useState("");
    const [rate, setRate] = useState("");
    const [months, setMonths] = useState("");
    const [result, setResult] = useState<{ monthly: number; totalInterest: number } | null>(null);

    const calculateLoan = () => {
        const p = parseFloat(principal.replace(/,/g, ""));
        const currentRate = parseFloat(rate);
        const m = parseInt(months);

        if (p > 0 && currentRate > 0 && m > 0) {
            const r = (currentRate / 100) / 12; // 월 이자율
            const factor = Math.pow(1 + r, m);
            const monthlyPmt = (p * r * factor) / (factor - 1);

            setResult({
                monthly: monthlyPmt,
                totalInterest: (monthlyPmt * m) - p
            });
        }
    };

    return (
        <div className="space-y-4 max-w-sm">
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="loan_principal">대출 원금 (원)</Label>
                    <Input
                        id="loan_principal"
                        type="number"
                        placeholder="예: 100000000"
                        value={principal}
                        onChange={(e) => setPrincipal(e.target.value)}
                    />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="loan_rate">연 이자율 (%)</Label>
                        <Input
                            id="loan_rate"
                            type="number"
                            placeholder="예: 4.5"
                            value={rate}
                            onChange={(e) => setRate(e.target.value)}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="loan_months">대출 기간 (개월)</Label>
                        <Input
                            id="loan_months"
                            type="number"
                            placeholder="예: 120"
                            value={months}
                            onChange={(e) => setMonths(e.target.value)}
                        />
                    </div>
                </div>
            </div>
            <Button onClick={calculateLoan} className="w-full">계산하기 (원리금균등)</Button>

            {result && (
                <div className="p-4 bg-primary/5 rounded-lg border border-primary/20 space-y-2">
                    <div className="flex justify-between text-base font-bold text-primary">
                        <span>매월 상환액</span>
                        <span>{Math.round(result.monthly).toLocaleString()}원</span>
                    </div>
                    <div className="flex justify-between text-sm border-t border-primary/20 pt-2">
                        <span className="text-zinc-600 dark:text-zinc-400">총 약정 이자</span>
                        <span className="font-semibold">{Math.round(result.totalInterest).toLocaleString()}원</span>
                    </div>
                </div>
            )}
        </div>
    );
}
