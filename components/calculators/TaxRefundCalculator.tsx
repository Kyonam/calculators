"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export function TaxRefundCalculator() {
    const [salary, setSalary] = useState("");
    const [deduction, setDeduction] = useState("");
    const [taxCredit, setTaxCredit] = useState("");
    const [result, setResult] = useState<{ tax: number } | null>(null);

    const calculateTax = () => {
        const s = parseFloat(salary.replace(/,/g, "")) || 0;
        const d = parseFloat(deduction.replace(/,/g, "")) || 0;
        const c = parseFloat(taxCredit.replace(/,/g, "")) || 0;

        if (s > 0) {
            const taxable = Math.max(0, s - d);
            // 단순화된 세율 적용 (15% 가정 - 실제 누진세율 적용 필요하나 예시용)
            const taxAmount = (taxable * 0.15) - c;

            setResult({
                tax: taxAmount
            });
        }
    };

    return (
        <div className="space-y-4 max-w-sm">
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="salary">총급여액 (원)</Label>
                    <Input
                        id="salary"
                        type="number"
                        placeholder="예: 50000000"
                        value={salary}
                        onChange={(e) => setSalary(e.target.value)}
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="deduction">소득공제액 (원)</Label>
                    <Input
                        id="deduction"
                        type="number"
                        placeholder="예: 15000000"
                        value={deduction}
                        onChange={(e) => setDeduction(e.target.value)}
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="tax_credit">세액공제액 (원)</Label>
                    <Input
                        id="tax_credit"
                        type="number"
                        placeholder="예: 2000000"
                        value={taxCredit}
                        onChange={(e) => setTaxCredit(e.target.value)}
                    />
                </div>
            </div>
            <Button onClick={calculateTax} className="w-full">예상 세액 계산 (단순화 버전)</Button>

            {result && (
                <div className="p-4 bg-primary/5 rounded-lg border border-primary/20 space-y-2">
                    <div className="flex justify-between text-base font-bold">
                        <span>결정세액 예상</span>
                        <span className={result.tax < 0 ? "text-green-600" : "text-red-600"}>
                            {Math.round(result.tax).toLocaleString()}원
                        </span>
                    </div>
                    <p className="text-xs text-zinc-500 mt-2 text-right">
                        * 마이너스(-)일 경우 환급, 플러스(+)일 경우 추가 납부
                    </p>
                </div>
            )}
        </div>
    );
}
