import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  OnChangeFn,
  PaginationState,
  useReactTable,
} from '@tanstack/react-table';

import { Button } from '@/components/ui/button';

import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from '@/components/ui/table';
import { DataTableHeader } from '../GeneralTable/TableHeader';
import { EmptyState } from '../GeneralTable/EmptyState';
import { UserContext } from '@/contexts/Auth.context';
import { hasRole } from '@/lib/utils';

import { useNavigate } from 'react-router-dom';
import * as React from 'react';
import { useTranslation } from 'react-i18next';

interface HasId {
  id: number | string;
}

interface DataTableProps<TData extends HasId, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
  pageCount: number;
  pagination: PaginationState
  onPaginationChange: OnChangeFn<PaginationState>
}

export function DataTable<TData extends HasId, TValue>({
  columns,
  data,
  pageCount,
  pagination,
  onPaginationChange,
}: DataTableProps<TData, TValue>) {
  const { t } = useTranslation();

  const { user } = React.useContext(UserContext);

  const columnVisibility = React.useMemo(() => ({
    edit: hasRole(user, 'MANAGER') || hasRole(user, 'ADMINISTRATOR') || hasRole(user, 'RESPONSIBLE'),
  }), [user]);

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    manualPagination: true,
    pageCount,
    onPaginationChange,
    globalFilterFn: 'includesString',
    state: {
      pagination,
    },
    initialState: {
      columnVisibility,
    },
  });

  const navigate = useNavigate();

  return (
    <>
      <div>
        {/* Table */}
        <div className="rounded-md border bg-white border-none drop-shadow-lg drop-shadow-gray-100">
          <div className="px-7 py-5 text-xl font-bold border-b text-left pb-8">
            {t('sites')}
          </div>
          <Table className="mb-4">
            <DataTableHeader headerGroups={table.getHeaderGroups()} />
            <TableBody>
              {table.getPaginationRowModel().rows?.length ? (
                table.getPaginationRowModel().rows.map((row) => (
                  <TableRow
                    key={row.original.id}
                    className="group hover:bg-gray-100 h-14 cursor-pointer"
                    data-state={row.getIsSelected() && 'selected'}
                    onClick={(e) => {
                      navigate('/sites/' + row.original.id);
                      e.stopPropagation();
                    }}
                    data-cy="site"
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id} className="pl-8 text-left">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (<EmptyState colSpan={columns.length} />)
              }
            </TableBody>
          </Table>
        </div>
        <div className="flex items-center justify-end space-x-2 py-4">
          <Button
            className="cursor-pointer"
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            {t('previous')}
          </Button>
          <Button
            className="cursor-pointer"
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            {t('next')}
          </Button>
        </div>
      </div>
    </>
  );
}
