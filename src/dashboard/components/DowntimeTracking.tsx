import {Smile} from 'lucide-react';
import {useEffect, useRef} from "react";
import Chart from "chart.js/auto";
import 'chartjs-adapter-date-fns';

interface Props {
    iconSize?: number;
    downtimeRecords: Record<string, number>;
}

export function DowntimeTracking({iconSize = 32, downtimeRecords}: Props) {
    const downtimeRecordValues = Object.values(downtimeRecords);
    const avgDowntime = downtimeRecordValues.reduce((sum, record) => sum + record) / downtimeRecordValues.length;
    const avgDowntimeHours = Math.floor(avgDowntime);
    const avgDowntimeMinutes = Math.round((avgDowntime - avgDowntimeHours) * 60);

    return <div className="bg-white rounded-2xl shadow p-6 pt-0 flex flex-col">
        <div className="flex items-center justify-between gap-10 h-35">
            <div className="flex flex-col items-start">
                <h3 className="text-lg font-bold text-gray-900">%%Downtime tracking</h3>
                <p className="text-sm text-gray-400 mb-4">%%in hours</p>
            </div>

            <div
                className="rounded-xl p-4 flex items-center justify-center w-52 h-40 gap-5">
                <div className={"flex flex-col items-end"}>
                    <span className="text-sm text-blue-400 mt-1">%%Average</span>
                    <span className="text-xl font-bold break-all">{`${avgDowntimeHours}%%h ${avgDowntimeMinutes}%%m`}</span>
                </div>
                <div className="bg-blue-500 rounded-full p-2 mb-2">
                    <Smile className="text-white" size={iconSize}/>
                </div>
            </div>
        </div>

        <DowntimeChart downtimeRecords={downtimeRecords}/>
    </div>
}

function DowntimeChart({downtimeRecords}: Pick<Props, "downtimeRecords">) {
    const chartRef = useRef(null);
    const chartInstanceRef = useRef(null);

    useEffect(() => {
        const canvasElement = chartRef.current;
        if (!canvasElement) {
            console.error("Canvas element not found");
            return;
        }

        const existingChart = Chart.getChart(canvasElement);
        if (existingChart) {
            existingChart.destroy();
        }

        const ctx = canvasElement.getContext("2d");
        if (!ctx) {
            console.error("Could not get canvas context");
            return;
        }

        let hoursPerDay = [];
        try {
                for (const [key, value] of Object.entries(downtimeRecords)) {
                    const timestamp = parseInt(key, 10);
                    if (!isNaN(timestamp)) {
                        hoursPerDay.push({
                            x: new Date(timestamp).toISOString().substring(0, 10),
                            y: value
                        });
                    } else {
                        console.warn(`Invalid timestamp key found: ${key}`);
                    }
                }
                hoursPerDay.sort((a, b) => new Date(a.x) - new Date(b.x));
        } catch (error) {
            console.error("Error processing data:", error);
            hoursPerDay = [];
        }

        let delayed: boolean;
        let gradient = ctx.createLinearGradient(0, 0, 0, 400);
        gradient.addColorStop(0, 'rgba(58,123,213,1)');
        gradient.addColorStop(1, 'rgba(0,210,255,0.3)');

        const data = {
            datasets: [{
                data: hoursPerDay,
                label: "%%Amount Of Hours",
                fill: true,
                backgroundColor: gradient,
                borderColor: "#fff",
                pointBackgroundColor: "#fff",
                tension: 0.4,
            }],
        };

        const config = {
            type: 'bar',
            data: data,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: {
                    onComplete: () => { delayed = true; },
                    delay: (context) => {
                        let delay = 0;
                        if (context.type === "data" && context.mode === "default" && !delayed) {
                            delay = context.dataIndex * 30 + context.datasetIndex * 100;
                        }
                        return delay;
                    },
                },
                scales: {
                    x: {
                        grid: { display: false },
                        type: "time",
                        time: {
                            unit: 'day',
                            tooltipFormat: 'MMM d, yyyy',
                            displayFormats: { day: 'MMM d' }
                        },
                        ticks: { color: '#ccc' },
                        // adapters: { date: { locale: %%enUS } }
                    },
                    y: {
                        beginAtZero: true,
                        grid: { display: true, color: "rgba(255, 255, 255, 0.1)" },
                        ticks: { color: '#ccc' },
                        title: { display: true, text: '%%Downtime (Hours)', color: '#fff' }
                    },
                },
            },
        };

        chartInstanceRef.current = new Chart(ctx, config);

        return () => {
            if (chartInstanceRef.current) {
                chartInstanceRef.current.destroy();
                chartInstanceRef.current = null;
            }
        };

    }, []);

    return (
        <div style={{height: '23em'}}>
            <canvas ref={chartRef} id="downtimeTrackingChart"></canvas>
        </div>
    );
}