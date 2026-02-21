"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export function DiscountCalculator() {
    const [price, setPrice] = useState("");
    const [discount, setDiscount] = useState("");
    const [result, setResult] = useState<{ finalPrice: number; saved: number } | null>(null);

    const calculateDiscount = () => {
        const p = parseFloat(price.replace(/,/g, ""));
        const d = parseFloat(discount);

        if (p > 0 && d >= 0 && d <= 100) {
            const finalP = p * (1 - d / 100);

            setResult({
                finalPrice: finalP,
                saved: p - finalP
            });
        }
    };

    return (
        <div className="space-y-4 max-w-sm">
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="price">원래 가격 (원)</Label>
                    <Input
                        id="price"
                        type="number"
                        placeholder="예: 50000"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="discount">할인율 (%)</Label>
                    <Input
                        id="discount"
                        type="number"
                        placeholder="예: 20"
                        value={discount}
                        onChange={(e) => setDiscount(e.target.value)}
                    />
                </div>
            </div>
            <Button onClick={calculateDiscount} className="w-full">할인가 계산</Button>

            {result && (
                <div className="p-4 bg-primary/5 rounded-lg border border-primary/20 space-y-2">
                    <div className="flex justify-between text-sm">
                        <span className="text-zinc-600 dark:text-zinc-400">할인(절약) 금액</span>
                        <span className="font-semibold text-red-500">-{Math.round(result.saved).toLocaleString()}원</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold text-primary border-t border-primary/20 pt-2">
                        <span>최종 구매가</span>
                        <span>{Math.round(result.finalPrice).toLocaleString()}원</span>
                    </div>
                </div>
            )}
        </div>
    );
}
