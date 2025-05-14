import { Site } from '@/types/site';
import { ColumnDef } from '@tanstack/react-table';
import { Button } from '@/components/ui/button';
import { FilePenIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useMemo } from 'react';

export function useSiteColumns() {
  const { t } = useTranslation();

  return useMemo<ColumnDef<Site>[]>(() => [
    {
      accessorKey: 'name',
      header: t('name'),
      cell: ({ getValue }) => {
        const name = getValue() as string;
        return <span className="font-bold" data-cy="site_name">{name}</span>;
      },
    },
    {
      accessorFn: (row) => row.street + ' ' + row.streetnumber + ', ' + row.zipcode + ' ' + row.city,
      header: t('address'),
    },
    {
      accessorFn: (row) => row.responsible.firstname + ' ' + row.responsible.lastname,
      header: t('responsible'),
      cell: ({ row }) => {
        const { firstname, lastname } = row.original.responsible;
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
      id: 'edit',
      cell: ({ row }) => {
        const site = row.original;

        return (
          <Link to={`/sites/${site.id}/edit`} onClick={(e) => e.stopPropagation()}>
            <Button
              variant="ghost"
              size="icon"
              className={`
              opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity
              cursor-pointer w-10 h-10
              bg-transparent hover:bg-blue-100
              text-blue-600 hover:text-blue-700
              flex items-center justify-center
            `}
              data-cy='site_edit_btn'
            >
              <FilePenIcon className="w-10 h-10"/>
            </Button>
          </Link>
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
  ], [t]);
}
