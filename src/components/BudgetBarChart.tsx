import { useMemo } from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { FolderOpen } from 'lucide-react';
import { ChartTooltip } from './charts/ChartToolTip';

interface Project {
    id: string;
    clientName: string;
    projectName: string;
    budget: number;
}

export const BudgetBarChart = ({ projects }: { projects: Project[] }) => {
    const chartData = useMemo(
        () =>
            projects.map((p) => ({
                name: p.projectName.length > 12
                    ? `${p.projectName.slice(0, 12)}…`
                    : p.projectName,
                budget: p.budget,
            })),
        [projects]
    );

    if (projects.length === 0) {
        return (
            <div className="flex h-[200px] sm:h-[260px] lg:h-[300px] flex-col items-center justify-center gap-2">
                <FolderOpen className="h-8 w-8 text-slate-300" />
                <p className="text-xs sm:text-sm text-slate-400">Add a project to see the chart</p>
            </div>
        );
    }

    return (
        <div className="h-[200px] sm:h-[260px] lg:h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 8, right: 4, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="4 4" stroke="#f1f5f9" vertical={false} />
                    <XAxis
                        dataKey="name"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 10, fill: '#94a3b8' }}
                        interval="preserveStartEnd"
                        dy={8}
                    />
                    <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 10, fill: '#94a3b8' }}
                        tickFormatter={(v) => `$${v >= 1000 ? `${v / 1000}k` : v}`}
                        width={48}
                    />
                    <Tooltip content={<ChartTooltip />} cursor={{ fill: '#f8fafc' }} />
                    <Bar
                        dataKey="budget"
                        fill="#3b82f6"
                        radius={[6, 6, 0, 0]}
                        maxBarSize={40}
                    />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};