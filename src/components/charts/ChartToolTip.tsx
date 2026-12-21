interface TooltipPayloadItem {
    name?: string;
    value?: number | string;
    color?: string;
}

interface ChartTooltipProps {
    active?: boolean;
    payload?: TooltipPayloadItem[];
    label?: string;
}

export const formatCurrency = (value: number) =>
    new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0,
    }).format(value);

export const ChartTooltip = ({ active, payload, label }: ChartTooltipProps) => {
    if (!active || !payload?.length) return null;

    return (
        <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 shadow-lg">
            {label && (
                <p className="text-xs font-medium text-slate-500 mb-1">{label}</p>
            )}
            {payload.map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                    <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm font-semibold text-slate-900">
                        {formatCurrency(Number(item.value))}
                    </span>
                </div>
            ))}
        </div>
    );
};