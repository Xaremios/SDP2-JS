import { Machine } from '@/types/machine';
import { ColumnDef } from '@tanstack/react-table';
import { Switch } from '@/components/ui/switch';
import { useState } from 'react';
import { machineStatus } from '../../../utils/machineStatus';

export const columns: ColumnDef<Machine>[] = [
  {
    accessorKey: 'status',
    header: '%%status',
  },
  {
    accessorKey: 'name',
    header: '%%machine',
  },
  {
    accessorKey: 'productionstatus',
    header: '%%productiestatus',
  },
  {
    accessorFn: (row) => row.site.name,
    header: '%%locatie',
  },
  {
    id: 'startStop',
    cell: ({ row }) => {
      const machine = row.original;
      const [status, setStatus] = useState<machineStatus>(machine.status);

      const handleToggle = (checked: boolean) => {
        const newStatus: machineStatus = checked
            ? machineStatus.RUNNING
            : machineStatus.STOPPED_MANUAL;

        setStatus(newStatus);

        /*
        const saveMachine = table.options.meta?.saveMachine;
        if (saveMachine) saveMachine(machine.id, newStatus);
        */
      };

      const handleClickSwitch = (e: React.MouseEvent) => {
        e.stopPropagation();
        handleToggle((e.target as HTMLInputElement).checked);
      };

      return (
        <div>
          <Switch
            checked={status === machineStatus.RUNNING}
            onCheckedChange={handleToggle}
            className={`group-hover:block hidden`}
            onClick={handleClickSwitch}
          />
        </div>
      );
    },
    header: '%%start/stop',
  },
];
