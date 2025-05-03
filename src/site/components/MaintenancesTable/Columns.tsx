import { Maintenance } from '@/types/maintenance';
import { ColumnDef } from '@tanstack/react-table';
import { maintenanceStatus } from '../../../utils/maintenanceStatus';

const formatDate = (dateString: string | null): string => {
  if (!dateString) return '—';

  const date = new Date(dateString);
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const year = date.getFullYear();

  return `${day}/${month}/${year}`;
};

export const columns: ColumnDef<Maintenance>[] = [
  {
    accessorKey: 'maintenancedate',
    header: '%%datum',
    cell: ({ getValue }) => {
      const dateValue = getValue() as string | null;
      return <span data-cy="maintenance_date">{formatDate(dateValue)}</span>;
    },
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
    
      const statusColors: Record<string, string> = {
        COMPLETED: 'text-green-500 bg-green-500',
        IN_PROGRESS: 'text-red-500 bg-red-500',
        SCHEDULED: 'text-blue-500 bg-blue-500',
      };

      const statusLabels: Record<maintenanceStatus, string> = {
        [maintenanceStatus.COMPLETED]: '%%Voltooid',
        [maintenanceStatus.IN_PROGRESS]: '%%In uitvoering',
        [maintenanceStatus.SCHEDULED]: '%%Ingepland',
      };

      return (
        <span className="flex items-center">
          <span className={`w-3 h-3 rounded-full mr-2 
          ${statusColors[status ?? '']?.split(' ')[1] || 'bg-gray-300'}`}></span>
          <span className={`font-bold 
          ${statusColors[status ?? '']?.split(' ')[0] || 'text-gray-500'}`}>
            {statusLabels[status] || '—'}
          </span>
        </span>
      );
    },
  },
];
