import {
  ColumnDef,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  OnChangeFn,
  PaginationState,
  useReactTable,
} from '@tanstack/react-table';

import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { DataTableHeader } from '../GeneralTable/TableHeader';
import { EmptyState } from '../GeneralTable/EmptyState';
import { UserContext } from '@/contexts/Auth.context';
import { hasRole } from '@/lib/utils';

import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { PlusIcon } from 'lucide-react';
import { SearchIcon } from 'lucide-react';

import { useNavigate } from 'react-router-dom';
import * as React from 'react';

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
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([
    { id: 'active', value: true },
  ]);

  const { user } = React.useContext(UserContext);

  const columnVisibility = React.useMemo(() => ({
    edit: hasRole(user, 'MANAGER') || hasRole(user, 'ADMINISTRATOR') || hasRole(user, 'RESPONSIBLE'),
  }), [user]);

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    manualPagination: true,
    pageCount,
    onColumnFiltersChange: setColumnFilters,
    onPaginationChange,
    globalFilterFn: 'includesString',
    state: {
      columnFilters,
      pagination,
    },
    initialState: {
      columnVisibility,
    },
  });

  const navigate = useNavigate();

  const toggleActiveFilter = (checked: boolean) => {
    setColumnFilters((prev) => {
      const withoutActive = prev.filter((f) => f.id !== 'active');
      if (checked) return [...withoutActive, { id: 'active', value: true }];
      else return [...withoutActive, { id: 'active', value: false }];
    });
  };

  return (
    <>
      {/* Filters */}
      <div className="flex items-center justify-center lg:justify-between py-4 space-x-9 flex-col lg:flex-row mb-7">
        <div className="flex items-center justify-center lg:justify-start gap-4 w-full mr-0">
          <h1 className="text-3xl font-bold">%%Overzicht sites</h1>
          {(hasRole(user, 'MANAGER') || hasRole(user, 'ADMINISTRATOR') || hasRole(user, 'RESPONSIBLE')) && (
            <Link to="/sites/new">
              <Button data-cy="site_add_btn" 
                className="cursor-pointer w-7.5 h-7.5 bg-red-700 text-white hover:bg-red-800">      
                <PlusIcon></PlusIcon>
              </Button>
            </Link>
          )}
        </div>
        <div className="flex items-center justify-center lg:justify-end gap-4 mt-8 lg:mt-0 w-full">
          <div className="flex items-center space-x-2">
            <span className="text-sm">%%Actief: </span>
            <Switch
              checked={!!columnFilters.find((f) => f.id === 'active' && f.value === true)}
              onCheckedChange={toggleActiveFilter}
              className="data-[state=checked]:bg-blue-500 bg-gray-300 transition-colors cursor-pointer"
            />
          </div>
          <div className="relative w-full max-w-sm">
            <Input
              placeholder="Filter"
              onChange={(e) => table.setGlobalFilter(String(e.target.value))}
              className="bg-white border-0 border-b border-gray-300 focus:border-b-blue-500 
              focus:ring-0 rounded-none pr-10"
              data-cy="site_search_input"
            />
            <SearchIcon className="absolute right-3 top-1/2 -translate-y-1/2 
            text-gray-400 w-4 h-4 pointer-events-none" />
          </div>
        </div>
      </div>

      <div>
        {/* Table */}
        <div className="rounded-md border bg-white border-none drop-shadow-lg drop-shadow-gray-100 w-full">
          <div className="px-7 py-5 text-xl font-bold border-b text-left pb-8">
            %%Sites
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
            %%Previous
          </Button>
          <Button
            className="cursor-pointer"
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            %%Next
          </Button>
        </div>
      </div>
    </>
  );
}
