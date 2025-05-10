import {
  ColumnDef,
  PaginationState,
  OnChangeFn,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  useReactTable,
  getPaginationRowModel,
} from '@tanstack/react-table';
  
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from '@/components/ui/table';
import { DataTableHeader } from '../GeneralTable/TableHeader';
import { EmptyState } from '../GeneralTable/EmptyState';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

// Interfaces
// ==========
interface HasId {
  id: number | string;
}
  
interface DataTableProps<TData extends HasId, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
  pageCount: number;
  pagination: PaginationState
  onPaginationChange: OnChangeFn<PaginationState>
  siteId?: number | string;
}
  
// DataTable
// =========
export function DataTable<TData extends HasId, TValue>({
  columns,
  data,
  pageCount,
  pagination,
  onPaginationChange,
  siteId,
  
}: DataTableProps<TData, TValue>) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    manualPagination: true,
    pageCount,
    onPaginationChange,
    globalFilterFn: 'includesString',
    state: {
      pagination,
    },
  });
  const { t } = useTranslation();

  const navigate = useNavigate();

  return (
    <>
      {/* Table */}
      <div>
        <div className="rounded-md border bg-white border-none drop-shadow-lg drop-shadow-gray-100 w-full">
          <div className="px-7 py-5 text-xl font-bold border-b text-left pb-8">
            {t('machines')}
          </div>
          <Table className="mb-4 overflow-x-auto">
            <DataTableHeader headerGroups={table.getHeaderGroups()} />
            <TableBody data-cy="table-body">
              {table.getPaginationRowModel().rows?.length > 0 ? (
                table.getPaginationRowModel().rows.map((row) => (
                  <TableRow
                    key={row.original.id}
                    className="group hover:bg-gray-100 h-14 cursor-pointer"
                    data-state={row.getIsSelected() && 'selected'}
                    onClick={(e) => {
                      navigate(`/sites/${siteId}/machines/` + row.original.id);
                      e.stopPropagation();
                    }}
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
        {/* Pagination Buttons */}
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
