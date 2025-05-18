import {Smile} from 'lucide-react';
import {useEffect, useRef} from 'react';
import Chart, {ChartConfiguration, ScriptableContext} from 'chart.js/auto';
import 'chartjs-adapter-date-fns';
import { useTranslation } from 'react-i18next';

interface Props {
  iconSize?: number;
  downtimeRecords: Record<string, number>;
}

export function DowntimeTracking({iconSize = 32, downtimeRecords}: Props) {
  const downtimeRecordValues = Object.values(downtimeRecords);
  const avgDowntime = downtimeRecordValues.length > 0 
    ? downtimeRecordValues.reduce((sum, record) => sum + record) / downtimeRecordValues.length 
    : 0;
  const avgDowntimeHours = Math.floor(avgDowntime);
  const avgDowntimeMinutes = Math.round((avgDowntime - avgDowntimeHours) * 60);

  const { t } = useTranslation();

  return <div className="bg-white rounded-2xl shadow p-6 pt-0 flex flex-col flex-1 max-w-full lg:max-w-3xl">
    <div className="flex items-center justify-between gap-10 h-35">
      <div className="flex flex-col items-start">
        <h3 className="text-lg font-bold text-gray-900">{t('downtimeTracking')}</h3>
        <p className="text-sm text-gray-400 mb-4">{t('inHours')}</p>
      </div>

      <div
        className="rounded-xl p-4 flex items-center justify-center h-40 gap-5">
        <div className={'flex flex-col items-end text-right'}>
          <span className="text-sm text-blue-400 mt-1">{t('average')}</span>
          <span className="text-xl font-bold break-all">{`${avgDowntimeHours}${t('hours')} ${avgDowntimeMinutes}${t('minutes')}`}</span>
        </div>
        <div className="bg-blue-500 rounded-full p-2 mb-2">
          <Smile className="text-white" size={iconSize}/>
        </div>
      </div>
    </div>

    <DowntimeChart downtimeRecords={downtimeRecords}/>
  </div>;
}

type DowntimeDataPoint = { x: string; y: number };
type DowntimeChartInstance = Chart<'bar', DowntimeDataPoint[]>;

function DowntimeChart({downtimeRecords}: Pick<Props, 'downtimeRecords'>) {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstanceRef = useRef<DowntimeChartInstance | null>(null);

  const { t } = useTranslation();

  useEffect(() => {
    const canvasElement = chartRef.current;
    if (!canvasElement) {
      console.error('Canvas element not found');
      return;
    }

    const existingChart = Chart.getChart(canvasElement);
    if (existingChart) {
      existingChart.destroy();
    }

    const ctx = canvasElement.getContext('2d');
    if (!ctx) {
      console.error('Could not get canvas context');
      return;
    }

    let hoursPerDay: DowntimeDataPoint[] = [];
    try {
      for (const [key, value] of Object.entries(downtimeRecords)) {
        const timestamp = parseInt(key, 10);
        if (!isNaN(timestamp)) {
          hoursPerDay.push({
            x: new Date(timestamp).toISOString().substring(0, 10),
            y: value,
          });
        } else {
          console.warn(`Invalid timestamp key found: ${key}`);
        }
      }
      hoursPerDay.sort((a, b) => new Date(a.x).getTime() - new Date(b.x).getTime());
    } catch (error) {
      console.error('Error processing data:', error);
      hoursPerDay = [];
    }

    let delayed: boolean;
    const gradient = ctx.createLinearGradient(0, 0, 0, 400);
    gradient.addColorStop(0, 'rgba(58,123,213,1)');
    gradient.addColorStop(1, 'rgba(0,210,255,0.3)');

    const data = {
      datasets: [{
        data: hoursPerDay,
        label: t('amountOfHours'),
        fill: true,
        backgroundColor: gradient,
        borderColor: '#fff',
        pointBackgroundColor: '#fff',
        tension: 0.4,
      }],
    };

    const config: ChartConfiguration<'bar', DowntimeDataPoint[]> = {
      type: 'bar',
      data: data,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: {
          onComplete: () => {
            delayed = true; 
          },
          delay: (context: ScriptableContext<'bar'>) => {
            let delay = 0;
            if (context.type === 'data' && context.mode === 'default' && !delayed) {
              delay = context.dataIndex * 30 + context.datasetIndex * 100;
            }
            return delay;
          },
        },
        scales: {
          x: {
            grid: { display: false },
            type: 'time',
            time: {
              unit: 'day',
              tooltipFormat: 'MMM d, yyyy',
              displayFormats: { day: 'MMM d' },
            },
            ticks: { color: '#ccc' },
            // adapters: { date: { locale: enUS } }
          },
          y: {
            beginAtZero: true,
            grid: { display: true, color: 'rgba(255, 255, 255, 0.1)' },
            ticks: { color: '#ccc' },
            title: { display: true, text: t('downtimeHours'), color: '#fff' },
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

  }, [downtimeRecords]);

  return (
    <div style={{height: '23em'}}>
      <canvas ref={chartRef} id="downtimeTrackingChart"></canvas>
    </div>
  );
}
