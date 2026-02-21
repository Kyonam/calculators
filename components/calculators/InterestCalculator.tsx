"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export function InterestCalculator() {
    const [principal, setPrincipal] = useState("");
    const [rate, setRate] = useState("");
    const [months, setMonths] = useState("");
    const [result, setResult] = useState<{ total: number; interest: number; tax: number } | null>(null);

    const calculateInterest = () => {
        const p = parseFloat(principal.replace(/,/g, ""));
        const r = parseFloat(rate) / 100;
        const m = parseInt(months);

        if (p > 0 && r > 0 && m > 0) {
            // 단리 예금 기준: 원금 * 연이율 * (개월수/12)
            const preTaxInterest = p * r * (m / 12);
            const tax = preTaxInterest * 0.154; // 일반과세 15.4%
            const afterTaxInterest = preTaxInterest - tax;

            setResult({
                total: p + afterTaxInterest,
                interest: afterTaxInterest,
                tax: tax
            });
        }
    };

    return (
        <div className="space-y-4 max-w-sm">
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="principal">가입 금액 (원)</Label>
                    <Input
                        id="principal"
                        type="number"
                        placeholder="예: 10000000"
                        value={principal}
                        onChange={(e) => setPrincipal(e.target.value)}
                    />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="rate">연 이자율 (%)</Label>
                        <Input
                            id="rate"
                            type="number"
                            placeholder="예: 3.5"
                            value={rate}
                            onChange={(e) => setRate(e.target.value)}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="months">가입 기간 (개월)</Label>
                        <Input
                            id="months"
                            type="number"
                            placeholder="예: 12"
                            value={months}
                            onChange={(e) => setMonths(e.target.value)}
                        />
                    </div>
                </div>
            </div>
            <Button onClick={calculateInterest} className="w-full">계산하기</Button>

            {result && (
                <div className="p-4 bg-primary/5 rounded-lg border border-primary/20 space-y-2">
                    <div className="flex justify-between text-sm">
                        <span className="text-zinc-600 dark:text-zinc-400">세후 이자 (15.4% 제외)</span>
                        <span className="font-semibold">{Math.round(result.interest).toLocaleString()}원</span>
                    </div>
                    <div className="flex justify-between text-base font-bold text-primary border-t border-primary/20 pt-2">
                        <span>만기 예상 금액</span>
                        <span>{Math.round(result.total).toLocaleString()}원</span>
                    </div>
                </div>
            )}
        </div>
    );
}
