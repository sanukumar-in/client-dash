import { useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { Users } from 'lucide-react';
import { ChartTooltip } from './charts/ChartToolTip';

interface Project {
    id: string;
    clientName: string;
    budget: number;
}

const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#14b8a6'];

export const ClientsPieChart = ({ projects }: { projects: Project[] }) => {
    const { chartData, total } = useMemo(() => {
        const totals: Record<string, number> = {};
        projects.forEach((p) => {
            totals[p.clientName] = (totals[p.clientName] || 0) + p.budget;
        });
        const data = Object.entries(totals)
            .map(([name, value]) => ({ name, value }))
            .sort((a, b) => b.value - a.value);
        return { chartData: data, total: data.reduce((s, d) => s + d.value, 0) };
    }, [projects]);

    if (chartData.length === 0) {
        return (
            <div className="flex h-[200px] sm:h-[260px] lg:h-[300px] flex-col items-center justify-center gap-2">
                <Users className="h-8 w-8 text-slate-300" />
                <p className="text-xs sm:text-sm text-slate-400">No clients yet</p>
            </div>
        );
    }

    return (
        <div className="flex h-[240px] sm:h-[260px] lg:h-[300px] flex-col items-center gap-4">
            <div className="relative h-[160px] sm:h-[180px] w-full max-w-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={chartData}
                            dataKey="value"
                            nameKey="name"
                            innerRadius="62%"
                            outerRadius="88%"
                            paddingAngle={2}
                            cornerRadius={4}
                            stroke="none"
                        >
                            {chartData.map((entry, i) => (
                                <Cell key={entry.name} fill={COLORS[i % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip content={<ChartTooltip />} />
                    </PieChart>
                </ResponsiveContainer>

                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-xs text-slate-400">Total</span>
                    <span className="text-sm sm:text-lg font-bold text-slate-900">
                        ${total.toLocaleString()}
                    </span>
                </div>
            </div>

            <div className="w-full max-w-[280px] space-y-2">
                {chartData.map((item, i) => (
                    <div key={item.name} className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0 flex-1">
                            <span
                                className="h-2 w-2 shrink-0 rounded-full"
                                style={{ backgroundColor: COLORS[i % COLORS.length] }}
                            />
                            <span className="truncate text-xs text-slate-600">{item.name}</span>
                        </div>
                        <span className="text-xs font-medium text-slate-900">
                            {Math.round((item.value / total) * 100)}%
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};