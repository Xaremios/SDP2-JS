import {Smile} from 'lucide-react';
import {MachineMetric} from '@/types/site.ts';

interface Props {
  healthiestMachine: MachineMetric | undefined;
  healthPercent: number;
  iconSize?: number;
}

export function HealthStatus({
  healthiestMachine,
  healthPercent,
  iconSize = 32,
}: Props) {
  return <div className="bg-white rounded-2xl shadow p-6 flex items-center justify-between gap-10 flex-2">
    <div className="flex flex-col justify-between h-full">
      <div>
        <h3 className="text-lg font-bold text-gray-900">%%Health</h3>
        <p className="text-sm text-gray-400 mb-4">%%of site</p>
      </div>
      <div className='flex flex-col'>
        <button className="text-sm text-blue-500 text-left">%%Healthiest machine</button>
        <span className="text-sm text-gray-700 mt-1 font-bold">MCH-{healthiestMachine?.id}</span>
      </div>
    </div>

    <div
      className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl p-4 flex flex-col items-center justify-center w-full h-full">
      <div className="bg-teal-400 rounded-full p-2 mb-2">
        <Smile className="text-white" size={iconSize}/>
      </div>
      <span className="text-3xl font-bold text-white">{`${parseFloat((healthPercent * 100).toFixed(0))}%`}</span>
      <span className="text-xs text-blue-200 mt-1">%%Based on downtime</span>
    </div>
  </div>;
}