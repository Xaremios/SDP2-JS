import { Machine } from '@/types/machine';
import { ColumnDef } from '@tanstack/react-table';
import { Switch } from '@/components/ui/switch';
import { machineStatus } from '../../../utils/machineStatus';

export const columns: ColumnDef<Machine>[] = [
  {
    accessorKey: 'status',
    header: '%%status',
    filterFn: (row, id, value) => {
      if (!value || value.length === 0) return true;
      return value.includes(row.getValue(id));
    },
  },
  {
    accessorKey: 'name',
    header: '%%machine',
  },
  {
    accessorKey: 'productionstatus',
    header: '%%productiestatus',
    filterFn: (row, id, value) => {
      if (!value || value.length === 0) return true;
      return value.includes(row.getValue(id));
    },
  },
  {
    accessorFn: (row) => row.site?.name,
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
        <div>
          <Switch
            checked={machine.status === machineStatus.RUNNING}
            /*onCheckedChange={handleToggle}*/
            className={'group-hover:block hidden'}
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
