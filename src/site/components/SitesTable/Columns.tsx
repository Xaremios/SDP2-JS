import { Site } from '@/types/site';
import { ColumnDef } from '@tanstack/react-table';
import { Button } from '@/components/ui/button';
import { FilePenIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

export const columns: ColumnDef<Site>[] = [
  {
    accessorKey: 'name',
    header: '%%name',
    cell: (info) => <span data-cy="site_name">{info.getValue() as string}</span>,
  },
  {
    accessorFn: (row) => row.street + ' ' + row.streetnumber + ', ' + row.zipcode + ' ' + row.city,
    header: '%%address',
  },
  {
    accessorFn: (row) => row.responsible.firstname + ' ' + row.responsible.lastname,
    header: '%%responsible',
  },
  {
    id: 'edit',
    cell: ({ row }) => {
      const site = row.original;

      return (
        <Button 
          variant='outline' 
          size='icon'
          data-cy='site_edit_btn'
        >
          <Link to={`/sites/${site.id}/edit`} onClick={(e) => e.stopPropagation()}>
            <FilePenIcon />
          </Link>
        </Button>
      );
    },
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
