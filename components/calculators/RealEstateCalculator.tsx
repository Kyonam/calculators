"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export function RealEstateCalculator() {
    const [amount, setAmount] = useState("");
    const [rate, setRate] = useState("0.4");
    const [result, setResult] = useState<{ fee: number; vat: number; total: number } | null>(null);

    const calculateFee = () => {
        const a = parseFloat(amount.replace(/,/g, ""));
        const r = parseFloat(rate) / 100;

        if (a > 0 && r > 0) {
            const fee = a * r;
            const vat = fee * 0.1; // 부가세 10%

            setResult({
                fee,
                vat,
                total: fee + vat
            });
        }
    };

    return (
        <div className="space-y-4 max-w-sm">
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="amount">거래 금액 (원)</Label>
                    <Input
                        id="amount"
                        type="number"
                        placeholder="예: 500000000"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="re_rate">협의 요율 (%)</Label>
                    <Input
                        id="re_rate"
                        type="number"
                        placeholder="상한요율 내 협의 (예: 0.4)"
                        value={rate}
                        onChange={(e) => setRate(e.target.value)}
                    />
                </div>
            </div>
            <Button onClick={calculateFee} className="w-full">계산하기</Button>

            {result && (
                <div className="p-4 bg-primary/5 rounded-lg border border-primary/20 space-y-2">
                    <div className="flex justify-between text-sm">
                        <span className="text-zinc-600 dark:text-zinc-400">중개보수</span>
                        <span className="font-semibold">{Math.round(result.fee).toLocaleString()}원</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-zinc-600 dark:text-zinc-400">부가가치세 (10%)</span>
                        <span className="font-semibold">{Math.round(result.vat).toLocaleString()}원</span>
                    </div>
                    <div className="flex justify-between text-base font-bold text-primary border-t border-primary/20 pt-2">
                        <span>총 지불 예상 금액</span>
                        <span>{Math.round(result.total).toLocaleString()}원</span>
                    </div>
                </div>
            )}
        </div>
    );
}
