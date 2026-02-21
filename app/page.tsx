"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";

import { BmiCalculator } from "@/components/calculators/BmiCalculator";
import { InterestCalculator } from "@/components/calculators/InterestCalculator";
import { RealEstateCalculator } from "@/components/calculators/RealEstateCalculator";
import { LoanCalculator } from "@/components/calculators/LoanCalculator";
import { TaxRefundCalculator } from "@/components/calculators/TaxRefundCalculator";
import { SeveranceCalculator } from "@/components/calculators/SeveranceCalculator";
import { DiscountCalculator } from "@/components/calculators/DiscountCalculator";
import { ReserveForcesCalculator } from "@/components/calculators/ReserveForcesCalculator";
import { CalorieCalculator } from "@/components/calculators/CalorieCalculator";
import { ExchangeRateCalculator } from "@/components/calculators/ExchangeRateCalculator";

const calculators = [
  {
    id: "bmi",
    title: "1. 비만도(BMI) 계산기",
    desc: "신체 질량 지수를 통해 본인의 체중 상태를 객관적으로 확인합니다.",
    formula: "BMI = 몸무게(kg) / 신장(m)²",
    guide: "신장을 미터(m) 단위로 변환한 뒤(예: 175cm → 1.75m), 몸무게를 신장의 제곱으로 나눕니다. 결과값이 18.5 미만이면 저체중, 18.5~23은 정상, 23~25는 과체중, 25 이상은 비만으로 분류됩니다.",
    Component: BmiCalculator,
  },
  {
    id: "interest",
    title: "2. 예적금 이자 계산기",
    desc: "목돈을 모으거나 맡겼을 때 받을 수 있는 실제 수익을 계산합니다.",
    formula: "단리 이자 = 원금 × 이율 × 기간",
    guide: "저축할 금액과 금리, 기간을 입력합니다. 일반적인 적금은 매월 불입액에 대해 기간별 이자가 다르게 붙으므로 포털 계산기를 병행하는 것이 정확합니다. 반드시 세금(일반 과세 15.4%)을 제외한 세후 수령액을 확인하세요.",
    Component: InterestCalculator,
  },
  {
    id: "realestate",
    title: "3. 부동산 중개수수료 계산기",
    desc: "부동산 거래 시 공인중개사에게 지불하는 일명 '복비'를 계산합니다.",
    formula: "거래금액 × 상한요율 (한도액 초과 시 한도액 적용)",
    guide: "매매, 전세, 월세 중 거래 유형을 선택하고 거래 금액을 입력합니다. 지역과 금액 구간에 따라 정해진 요율이 다르며, 부가가치세 10%가 별도로 청구될 수 있다는 점을 유의하여 예산을 세워야 합니다.",
    Component: RealEstateCalculator,
  },
  {
    id: "loan",
    title: "4. 대출 이자(원리금균등) 계산기",
    desc: "매달 은행에 갚아야 하는 원금과 이자의 합계를 구합니다.",
    formula: "매월 상환액 = [원금 × 월이율 × (1+월이율)^n] / [(1+월이율)^n - 1] (n은 개월 수)",
    guide: "대출 금액, 연 이자율, 대출 기간을 입력합니다. 원리금균등 방식은 매달 내는 금액이 일정하여 지출 관리에 용이합니다. 중도상환 수수료가 있는지 미리 체크하면 추후 자금 계획 수립에 유리합니다.",
    Component: LoanCalculator,
  },
  {
    id: "tax",
    title: "5. 연말정산 환급금 계산기",
    desc: "1년 동안 납부한 세금을 정산하여 돌려받거나 추가 납부할 금액을 예상합니다.",
    formula: "결정세액 = (총급여 - 소득공제) × 세율 - 세액공제",
    guide: "총급여액과 사용한 신용카드 금액, 의료비, 교육비 등을 입력합니다. 미리보기 서비스를 통해 공제 한도를 확인하고, 남은 기간 동안 체크카드나 전통시장 이용 비중을 조절하여 환급액을 극대화할 수 있습니다.",
    Component: TaxRefundCalculator,
  },
  {
    id: "severance",
    title: "6. 퇴직금 계산기",
    desc: "직장을 그만둘 때 받을 수 있는 예상 퇴직금을 산출합니다.",
    formula: "1일 평균임금 × 30일 × (재직일수 / 365)",
    guide: "퇴직 전 3개월간의 임금 총액과 연차 수당, 상여금을 입력합니다. 재직 기간이 1년 이상이고 주 15시간 이상 근무했다면 지급 대상입니다. 고용노동부 계산기를 이용하면 세전 금액을 가장 정확하게 산출할 수 있습니다.",
    Component: SeveranceCalculator,
  },
  {
    id: "discount",
    title: "7. 퍼센트(할인율) 계산기",
    desc: "쇼핑 시 할인된 가격이나 인상률을 빠르게 파악할 때 유용합니다.",
    formula: "할인가 = 원래 가격 × (1 - 할인율/100)",
    guide: "물건의 원래 가격과 할인 퍼센트를 입력합니다. 예를 들어 50,000원짜리 상품이 20% 할인 중이라면 50,000 × 0.8을 계산하여 40,000원임을 알 수 있습니다. 가성비를 비교할 때 필수적인 도구입니다.",
    Component: DiscountCalculator,
  },
  {
    id: "reserve",
    title: "8. 예비군/민방위 계산기",
    desc: "본인이 현재 몇 년 차이며 어떤 훈련 대상인지 확인합니다.",
    formula: "현재 연도 - 전역 연도 (전역 당해는 0년 차)",
    guide: "전역한 연도를 입력합니다. 전역한 다음 해가 1년 차가 되며, 1~4년 차는 동원/동미참, 5~6년 차는 기본/작계훈련을 받습니다. 8년 차가 지나면 민방위로 편성되니 통지서 서류를 놓치지 않도록 관리하세요.",
    Component: ReserveForcesCalculator,
  },
  {
    id: "calorie",
    title: "9. 칼로리 소비 계산기",
    desc: "운동 종목별로 소모되는 에너지 양을 확인하여 식단을 조절합니다.",
    formula: "MET(운동강도) × 체중(kg) × 시간(h) × 1.05",
    guide: "운동 종류와 본인의 몸무게, 운동 시간을 입력합니다. 같은 시간이라도 강도가 높고 체중이 많이 나갈수록 소모되는 칼로리가 큽니다. 다이어트 시 본인의 활동 대사량을 계산하는 기준으로 활용하기 좋습니다.",
    Component: CalorieCalculator,
  },
  {
    id: "exchange",
    title: "10. 환율 계산기",
    desc: "해외 직구나 여행 시 원화 가치를 실시간으로 계산합니다.",
    formula: "외화 금액 × 현재 환율",
    guide: "환전하려는 국가의 통화를 선택하고 금액을 입력합니다. 이때 '살 때'와 '팔 때' 환율이 다르며, 은행마다 우대율(수수료 할인)이 다르므로 실시간 기준 환율보다 조금 더 넉넉하게 예산을 잡는 것이 안전합니다.",
    Component: ExchangeRateCalculator,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 font-sans pb-20">
      <header className="bg-white dark:bg-zinc-900 shadow-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold tracking-tight">실생활 필수 계산기 10선 가이드</h1>
        </div>
      </header>
      
      <main className="max-w-5xl mx-auto px-6 py-12">
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-4">일상의 복잡한 계산을 한 번에</h2>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            일상생활에서 자주 접하지만 계산하기 복잡했던 항목들을 정리했습니다. 
            필요한 계산기를 선택하고 바로 계산해보세요!
          </p>
        </div>

        <div className="grid gap-8">
          {calculators.map((calc) => (
            <Card key={calc.id} className="overflow-hidden border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="bg-white dark:bg-zinc-900 pb-4">
                <CardTitle className="text-2xl">{calc.title}</CardTitle>
                <CardDescription className="text-base mt-2">
                  {calc.desc}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6 bg-zinc-50 dark:bg-zinc-950/50">
                <div className="mb-8 space-y-4 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  <div className="bg-zinc-100 dark:bg-zinc-900 p-4 rounded-md font-mono text-zinc-800 dark:text-zinc-200">
                    <span className="font-semibold text-zinc-500 dark:text-zinc-400 select-none mr-2">공식 |</span> 
                    {calc.formula}
                  </div>
                  <div className="p-4 rounded-md border border-zinc-200 dark:border-zinc-800">
                    <span className="font-semibold text-zinc-900 dark:text-zinc-100 block mb-1">사용방법</span> 
                    {calc.guide}
                  </div>
                </div>

                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="calculator" className="border-none">
                    <AccordionTrigger className="bg-primary/5 hover:bg-primary/10 dark:bg-primary/10 dark:hover:bg-primary/20 px-4 py-3 rounded-lg text-primary font-medium transition-colors">
                      지금 바로 계산하기
                    </AccordionTrigger>
                    <AccordionContent className="pt-6 px-2">
                      <calc.Component />
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
