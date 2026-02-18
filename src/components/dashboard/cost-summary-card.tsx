import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, TrendingUp, TrendingDown } from "lucide-react";

interface CostSummaryProps {
    title: string;
    amount: number;
    trend: "up" | "down" | "neutral";
    percentage: number;
    icon?: React.ElementType;
}

export function CostSummaryCard({
    title,
    amount,
    trend,
    percentage,
    icon: Icon = DollarSign,
}: CostSummaryProps) {
    return (
        <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-slate-500">
                    {title}
                </CardTitle>
                <div className="h-8 w-8 rounded-full bg-indigo-50 flex items-center justify-center">
                    <Icon className="h-4 w-4 text-indigo-600" />
                </div>
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold text-slate-900">
                    ${amount.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                </div>
                <div className="flex items-center text-xs mt-1">
                    {trend === "up" ? (
                        <TrendingUp className="mr-1 h-3 w-3 text-rose-500" />
                    ) : (
                        <TrendingDown className="mr-1 h-3 w-3 text-emerald-500" />
                    )}
                    <span
                        className={
                            trend === "up"
                                ? "text-rose-500 font-medium"
                                : "text-emerald-500 font-medium"
                        }
                    >
                        {percentage}%
                    </span>
                    <span className="text-slate-400 ml-1">from last month</span>
                </div>
            </CardContent>
        </Card>
    );
}
