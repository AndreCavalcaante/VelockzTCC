"use client";

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from "recharts";

const data = [
    {
        name: "Jan",
        total: 2400,
        rental: 1500,
        fuel: 900,
    },
    {
        name: "Feb",
        total: 1398,
        rental: 1500,
        fuel: 800,
    },
    {
        name: "Mar",
        total: 9800,
        rental: 1500,
        fuel: 1200,
    },
    {
        name: "Apr",
        total: 3908,
        rental: 1500,
        fuel: 1100,
    },
    {
        name: "May",
        total: 4800,
        rental: 1500,
        fuel: 1300,
    },
    {
        name: "Jun",
        total: 3800,
        rental: 1500,
        fuel: 1000,
    },
];

export function DashboardCharts() {
    return (
        <ResponsiveContainer width="100%" height={350}>
            <BarChart data={data}>
                <XAxis
                    dataKey="name"
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                />
                <YAxis
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `$${value}`}
                />
                <Tooltip
                    cursor={{ fill: 'transparent' }}
                    contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }}
                />
                <Legend />
                <Bar
                    dataKey="rental"
                    fill="#4f46e5"
                    name="Rental Cost"
                    radius={[4, 4, 0, 0]}
                    stackId="a"
                />
                <Bar
                    dataKey="fuel"
                    fill="#f43f5e"
                    name="Fuel Cost"
                    radius={[4, 4, 0, 0]}
                    stackId="a"
                />
            </BarChart>
        </ResponsiveContainer>
    );
}
