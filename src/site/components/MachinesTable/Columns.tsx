import { Machine } from '@/types/machine';
import { ColumnDef } from '@tanstack/react-table';
import { Switch } from '@/components/ui/switch';
import { machineStatus } from '../../../utils/machineStatus';
import { productionStatus } from '@/utils/productionStatus';

export const columns: ColumnDef<Machine>[] = [
  {
    accessorKey: 'status',
    header: '%%status',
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
    
      const statusLabels: Record<machineStatus, string> = {
        [machineStatus.RUNNING]: 'Draait',
        [machineStatus.STOPPED_AUTO]: 'Automatisch Gestopt',
        [machineStatus.STOPPED_MANUAL]: 'Manueel Gestopt',
        [machineStatus.STARTABLE]: 'Startklaar',
        [machineStatus.IN_MAINTENANCE]: 'In Onderhoud',
      };
    
      return (
        <span
          className={`px-2 py-1 rounded font-semibold
            ${statusColors[status] || 'text-gray-400'}`}
        >
          {statusLabels[status] || status}
        </span>
      );
    },
  },
  {
    accessorKey: 'code',
    header: '%%machine',
  },
  {
    accessorKey: 'productionstatus',
    header: '%%productiestatus',
    filterFn: (row, id, value) => {
      if (!value || value.length === 0) return true;
      return value.includes(row.getValue(id));
    },
    cell: ({ getValue }) => {
      const status = getValue() as productionStatus;
  
      const statusLabels: Record<productionStatus, string> = {
        [productionStatus.HEALTHY]: 'Gezond',
        [productionStatus.FAILING]: 'Falend',
        [productionStatus.NEEDS_MAINTENANCE]: 'Onderhoud Nodig',
      };

      return (
        <span className="bg-gray-50 text-gray-400 font-medium px-5 py-1 rounded-full">
          {statusLabels[status] || status}
        </span>
      );
    },
  },
  {
    accessorFn: (row) => {
      console.log(row);
      return row.Site?.name;
    },
    header: '%%locatie',
  },
  {
    id: 'startStop',
    cell: ({ row/*, table*/ }) => {
      const machine = row.original;

      /*
      const handleToggle = (checked: boolean) => {
        const newStatus: machineStatus = checked
          ? machineStatus.RUNNING
          : machineStatus.STOPPED_MANUAL;

        const saveMachine = table.options.meta?.saveMachine;
        if (saveMachine) saveMachine(machine.id, newStatus);
      };*/

      return (
        <div className='flex items-center justify-center'>
          <Switch
            checked={machine.status === machineStatus.RUNNING}
            /*onCheckedChange={handleToggle}*/
            className={
              'group-hover:block hidden data-[state=checked]:bg-green-500 bg-gray-300 transition-colors cursor-pointer'
            }
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      );
    },
    header: '%%start/stop',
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
];
