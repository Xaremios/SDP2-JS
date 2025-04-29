import { Maintenance } from '@/types/maintenance';
import { ColumnDef } from '@tanstack/react-table';
import { maintenanceStatus } from '../../../utils/maintenanceStatus';

export const columns: ColumnDef<Maintenance>[] = [
  {
    accessorKey: 'maintenancedate',
    header: '%%datum',
  },
  {
    accessorKey: 'id',
    header: '%%nr',
  },
  {
    accessorFn: (row) => row.Machine?.name,
    header: '%%machine',
  },
  {
    accessorFn: (row) => `${row.User?.firstname} ${row.User?.lastname}`,
    header: '%%reporter',
    cell: ({ row }) => {
      const reporter = row.original.User;
      const firstname = reporter?.firstname || 'N/A';
      const lastname = reporter?.lastname || 'N/A';
      const initials = `${firstname[0] ?? ''}${lastname[0] ?? ''}`.toUpperCase();
      const fullName = `${firstname} ${lastname}`;
  
      return (
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center 
          justify-center text-sm bg-red-700">
            {initials}
          </div>
          <span>{fullName}</span>
        </div>
      );
    },
  },
  {
    accessorKey: 'status',
    header: '%%status',
    filterFn: (row, id, value) => {
      if (!value || value.length === 0) return true;
      return value.includes(row.getValue(id));
    },
    cell: ({ getValue }) => {
      const status = getValue() as maintenanceStatus;
    
      const statusLabels: Record<maintenanceStatus, string> = {
        [maintenanceStatus.COMPLETED]: 'Voltooid',
        [maintenanceStatus.IN_PROGRESS]: 'In uitvoering',
        [maintenanceStatus.SCHEDULED]: 'Ingepland',
      };
  
      return (
        <span className="bg-gray-50 text-gray-400 font-medium px-5 py-1 rounded-full">
          {statusLabels[status] || status}
        </span>
      );
    },
  },
];
