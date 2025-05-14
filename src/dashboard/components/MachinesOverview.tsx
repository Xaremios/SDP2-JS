import {Table, TableHead, TableBody, TableRow, TableCell, TableHeader} from '@/components/ui/table';
import {useEnumLabel} from '@/utils/useEnumLabel';
import {machineStatus} from '@/utils/machineStatus';
import {productionStatus} from '@/utils/productionStatus';
import {useTranslation} from 'react-i18next';
import {Machine} from '@/types/machine';

interface Props {
  filteredMachines: Machine[];
}

export default function MachinesOverview({ filteredMachines }: Props) {
  const { t } = useTranslation();
  const getMachineStatusLabel = useEnumLabel<typeof machineStatus>('machineStatus');
  const getProductionStatusLabel = useEnumLabel<typeof productionStatus>('productionStatus');
  const statusColors: Record<string, string> = {
    RUNNING: 'text-green-500',
    STOPPED_AUTO: 'text-red-500',
    STOPPED_MANUAL: 'text-red-500',
    STARTABLE: 'text-yellow-500',
    IN_MAINTENANCE: 'text-blue-500',
  };

  return (
    <div className="bg-white rounded-2xl shadow p-8 mt-2 w-full max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-left">{t('machinesOverview')}</h2>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-gray-400 uppercase text-center">{t('status')}</TableHead>
              <TableHead className="text-gray-400 uppercase text-center">{t('machine')}</TableHead>
              <TableHead className="text-gray-400 uppercase text-center">{t('productionStatusLabel')}</TableHead>
              <TableHead className="text-gray-400 uppercase text-center">{t('location')}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredMachines.map((machine) => (
              <TableRow key={machine.id}>
                <TableCell className={`font-bold ${statusColors[machine.status] || 'text-gray-400'}`}>{getMachineStatusLabel(machine.status)}</TableCell>
                <TableCell>{machine.code}</TableCell>
                <TableCell>
                  <span className="bg-gray-50 text-gray-400 font-medium px-5 py-1 rounded-full">
                    {getProductionStatusLabel(machine.productionstatus)}
                  </span>
                </TableCell>
                <TableCell>{machine.Site?.name}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
} 