import { Machine } from '@/types/machine';
import { ColumnDef } from '@tanstack/react-table';
import { machineStatus } from '../../../utils/machineStatus';
import { productionStatus } from '@/utils/productionStatus';
import { CirclePlay , CirclePause } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useMemo } from 'react';
import { TriggerWithArgs } from 'swr/mutation';
import { KeyedMutator } from 'swr';
import { useEnumLabel } from '@/utils/useEnumLabel';

export function useMachineColumns(
  saveMachine: TriggerWithArgs<void, unknown, 'machines', {id?: number, status: machineStatus}>,
  mutateMachines: KeyedMutator<{ items: Machine[]; totalCount: number }>,
) {
  const { t } = useTranslation();

  const getMachineStatusLabel = useEnumLabel<typeof machineStatus>('machineStatus');
  const getProductionStatusLabel = useEnumLabel<typeof productionStatus>('productionStatus');

  return useMemo<ColumnDef<Machine>[]>(() => [
    {
      accessorKey: 'status',
      header: t('status'),
      filterFn: (row, id, value) => {
        if (!value || value.length === 0) return true;
        return value.includes(row.getValue(id));
      },
      cell: ({ getValue }) => {
        const status = getValue() as machineStatus;

        const statusColors: Record<machineStatus, string> = {
          [machineStatus.RUNNING]: 'text-green-500',
          [machineStatus.STOPPED_AUTO]: 'text-red-500',
          [machineStatus.STOPPED_MANUAL]: 'text-red-400',
          [machineStatus.STARTABLE]: 'text-yellow-500',
          [machineStatus.IN_MAINTENANCE]: 'text-blue-400',
        };

        // const statusLabels: Record<machineStatus, string> = {
        //   [machineStatus.RUNNING]: 'Draait',
        //   [machineStatus.STOPPED_AUTO]: 'Automatisch Gestopt',
        //   [machineStatus.STOPPED_MANUAL]: 'Manueel Gestopt',
        //   [machineStatus.STARTABLE]: 'Startklaar',
        //   [machineStatus.IN_MAINTENANCE]: 'In Onderhoud',
        // };

        return (
          <span
            className={`px-2 py-1 rounded font-semibold
            ${statusColors[status] || 'text-gray-400'}`}
          >
            {getMachineStatusLabel(status) || status}
          </span>
        );
      },
    },
    {
      accessorKey: 'code',
      header: t('machine'),
    },
    {
      accessorKey: 'productionstatus',
      header: t('productionStatusLabel'),
      filterFn: (row, id, value) => {
        if (!value || value.length === 0) return true;
        return value.includes(row.getValue(id));
      },
      cell: ({ getValue }) => {
        const status = getValue() as productionStatus;

        // const statusLabels: Record<productionStatus, string> = {
        //   [productionStatus.HEALTHY]: t('healthy'),
        //   [productionStatus.FAILING]: t('failing'),
        //   [productionStatus.NEEDS_MAINTENANCE]: t('needsMaintenance'),
        // };

        return (
          <span className="bg-gray-50 text-gray-400 font-medium px-5 py-1 rounded-full">
            {getProductionStatusLabel(status) || status}
          </span>
        );
      },
    },
    {
      accessorFn: (row) => row.Site?.name,
      header: t('location'),
    },
    {
      id: 'startStop',
      cell: ({ row }) => {
        const machine = row.original;

        const handleToggle = (checked: boolean) => {
          const newStatus: machineStatus = checked
            ? machineStatus.RUNNING
            : machineStatus.STOPPED_MANUAL;

          saveMachine({
            id: machine.id,
            status: newStatus,
          }).then(() => {
            mutateMachines();
          });
        };

        const isRunning = machine.status === machineStatus.RUNNING;

        return (
          <div className="flex items-center justify-center">
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleToggle(!isRunning);
              }}
              className={`
              block lg:hidden lg:group-hover:block
              transition-colors cursor-pointer
              w-10 h-10 rounded-full
              flex items-center justify-center
            `}
            >
              {isRunning ? (
                <CirclePause />
              ) : (
                <CirclePlay />
              )}
            </button>
          </div>
        );
      },
      header: t('start/stop'),
    },
    {
      id: 'active',
      accessorFn: (row) => row.active,
      filterFn: (row, columnId, filterValue) => {
        if (filterValue === undefined) return true;
        return row.getValue(columnId) === filterValue;
      },
      cell: () => null,
      header: '',
      enableHiding: true,
    },
  ], [t, saveMachine, mutateMachines]);
}
