interface InfoPillProps {
    title: string;
    subtitle: string;
}

function InfoPill({title, subtitle}: InfoPillProps) {
    return <div className="bg-gradient-to-br from-blue-400 to-blue-600 text-white rounded-xl p-4 w-56 mb-4">
        <div className="text-lg font-semibold mb-1">{title}</div>
        <div className="text-sm opacity-80">{subtitle}</div>
    </div>
}

interface CircularProgressProps {
    percentage: number;
    label: string;
    date: string;
    size?: number;
    strokeWidth?: number;
}

function CircularProgress({
                              percentage,
                              label,
                              date,
                              size = 180,
                              strokeWidth = 12,
                          }: CircularProgressProps) {
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference * (1 - percentage / 100);

    return (
        <svg width={size} height={size} className="mx-auto">
            <defs>
                <linearGradient id="gradUptime" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#00CC88" stopOpacity="1"/>
                    <stop offset="100%" stopColor="#00FFA5" stopOpacity="0"/>
                </linearGradient>
                <linearGradient id="background" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1"/>
                    <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0"/>
                </linearGradient>
            </defs>
            <circle
                className="text-gray-200"
                strokeWidth={strokeWidth}
                stroke="url(#background)"
                fill="transparent"
                r={radius}
                cx={size / 2}
                cy={size / 2}
            />
            <circle
                className="transition-stroke-dashoffset"
                strokeWidth={strokeWidth}
                stroke="url(#gradUptime)"
                strokeLinecap="round"
                fill="transparent"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                r={radius}
                cx={size / 2}
                cy={size / 2}
            />
            <text
                x="50%"
                y="48%"
                dominantBaseline="middle"
                textAnchor="middle"
                className="text-3xl font-bold"
            >
                {percentage}%
            </text>
            <text
                x="50%"
                y="62%"
                dominantBaseline="middle"
                textAnchor="middle"
                className="text-sm fill-gray-400"
            >
                {label}
            </text>
            <text
                x="50%"
                y="72%"
                dominantBaseline="middle"
                textAnchor="middle"
                className="text-xs fill-gray-400"
            >
                {date}
            </text>
        </svg>
    );
};

interface Props {
    unitsOnSite: number;
    unitsByMachine: number;
    machineName: number;
    uptimePercent: number;
    uptimeDate: string;
}

export function ProductionTracking({
                                       unitsOnSite,
                                       unitsByMachine,
                                       machineName,
                                       uptimePercent,
                                       uptimeDate,
                                   }: Props) {

    return <div className="bg-white rounded-2xl shadow p-6 flex items-center justify-between gap-8">
        <div className="flex flex-col">
            <h2 className="text-xl font-bold mb-4">%%Production tracking</h2>
            <InfoPill title={`${unitsOnSite} ${unitsOnSite === 1 ? "%%unit" : "%%units"}`}
                      subtitle={"%%Produced on site"}/>
            <InfoPill title={`${unitsByMachine} ${unitsByMachine === 1 ? "%%unit" : "%%units"}`}
                      subtitle={`%%By MCH-${machineName}`}/>
        </div>
        <div>
            <CircularProgress percentage={parseFloat((uptimePercent * 100).toFixed(1))} label={"%%Machine Uptime"}
                              date={uptimeDate}/>
        </div>
    </div>
}