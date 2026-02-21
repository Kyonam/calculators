"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export function ExchangeRateCalculator() {
    const [foreignAmt, setForeignAmt] = useState("");
    const [exchangeRate, setExchangeRate] = useState("");
    const [result, setResult] = useState<{ krw: number } | null>(null);

    const calculateExchange = () => {
        const f = parseFloat(foreignAmt.replace(/,/g, ""));
        const rate = parseFloat(exchangeRate.replace(/,/g, ""));

        if (f > 0 && rate > 0) {
            setResult({
                krw: f * rate
            });
        }
    };

    return (
        <div className="space-y-4 max-w-sm">
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="foreign_amt">외화 금액</Label>
                    <Input
                        id="foreign_amt"
                        type="number"
                        placeholder="예: 100 (달러, 엔 등)"
                        value={foreignAmt}
                        onChange={(e) => setForeignAmt(e.target.value)}
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="exchange_rate">적용 환율 (원)</Label>
                    <Input
                        id="exchange_rate"
                        type="number"
                        placeholder="예: 1350.5"
                        value={exchangeRate}
                        onChange={(e) => setExchangeRate(e.target.value)}
                    />
                </div>
            </div>
            <Button onClick={calculateExchange} className="w-full">원화 환산 금액 계산</Button>

            {result && (
                <div className="p-4 bg-primary/5 rounded-lg border border-primary/20 space-y-2">
                    <div className="flex justify-between items-baseline text-base font-bold text-primary">
                        <span>예상 환전 금액</span>
                        <span className="text-2xl">{Math.round(result.krw).toLocaleString()}원</span>
                    </div>
                    <p className="text-xs text-zinc-500 text-right mt-1">
                        * 우대율/수수료에 따라 실제 금액과 차이가 날 수 있습니다.
                    </p>
                </div>
            )}
        </div>
    );
}
