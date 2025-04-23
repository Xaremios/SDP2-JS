import { Site } from '@/types/site';
import { ColumnDef } from '@tanstack/react-table';
import { Button } from '@/components/ui/button';
import { FilePenIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
export const columns: ColumnDef<Site>[] = [
  {
    accessorKey: 'name',
    header: '%%name',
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
        <Button variant='outline' size='icon'
          className='
            invisible
            group-hover:visible
            transition-opacity
            duration-200'>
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
