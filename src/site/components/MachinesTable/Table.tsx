import {
    ColumnDef,
    ColumnFiltersState,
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
  import { Input } from '@/components/ui/input';
  import { Switch } from '@/components/ui/switch';
  import { DataTableHeader } from '../GeneralTable/TableHeader';
  import { EmptyState } from '../GeneralTable/EmptyState';
  import { Button } from '@/components/ui/button';
  
  import { machineStatus } from '../../../utils/machineStatus';
  import { productionStatus } from '../../../utils/productionStatus';
  
  import { useNavigate } from 'react-router-dom';
  import * as React from 'react';
  
  import { SearchIcon } from 'lucide-react';
  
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
  }
  
  // DataTable
  // =========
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
    });
  
    const navigate = useNavigate();
  
    const statusOptions = Object.values(machineStatus);
    const productionStatusOptions = Object.values(productionStatus);
    const toggleActiveFilter = (checked: boolean) => {
      setColumnFilters((prev) => {
        const withoutActive = prev.filter((f) => f.id !== 'active');
        if (checked) return [...withoutActive, { id: 'active', value: true }];
        else return [...withoutActive, { id: 'active', value: false }];
      });
    };
  
    return (
      <>
        {/* Filters - Using main's responsive structure, adding data-cy from HEAD */}
        <div className="flex flex-col lg:flex-row flex-wrap lg:items-center gap-4 py-4 mb-7 w-full">
  
          {/* Active + Search together md and up */}
          <div className="flex flex-row md:items-center gap-4 w-full lg:w-auto">
            {/* Active switch */}
            <div className="flex items-center space-x-2 w-full md:w-auto">
              <span className="text-sm">%%Actief: </span>
              <Switch
                checked={!!columnFilters.find((f) => f.id === 'active' && f.value === true)}
                onCheckedChange={toggleActiveFilter}
                className="data-[state=checked]:bg-blue-500 bg-gray-300 transition-colors cursor-pointer"
                data-cy="active-switch" // data-cy from HEAD added
              />
            </div>
  
            {/* Search */}
            <div className="relative w-full lg:w-60">
              <Input
                placeholder="Filter"
                onChange={(e) => table.setGlobalFilter(String(e.target.value))}
                className="bg-white border-0 border-b border-gray-300 focus:border-b-blue-500
                          focus:ring-0 rounded-none pr-10"
                data-cy="search-input" // data-cy from HEAD added
              />
              <SearchIcon className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4
                                    pointer-events-none" />
            </div>
          </div>
  
          {/* Status + Productionstatus together md and up */}
          <div className="flex flex-col md:flex-row md:items-center gap-4 w-full lg:w-auto">
            {/* Status filter */}
            <div className="flex items-center space-x-2 w-full lg:w-auto">
              <span className="text-sm">%%Status: </span>
              <select
                value={(columnFilters.find((f) => f.id === 'status')?.value as string) || ''}
                onChange={(e) => {
                  const value = e.target.value;
                  setColumnFilters((prev) => [
                    ...prev.filter((f) => f.id !== 'status'),
                    ...(value ? [{ id: 'status', value }] : []),
                  ]);
                }}
                // Using main's classes
                className="border rounded px-2 py-2 bg-white cursor-pointer text-gray-400 [&>option]:text-black
                        focus:text-black w-full lg:w-auto"
                // No data-cy needed here based on HEAD? Add if necessary.
              >
                <option value="">%%Alle statussen</option>
                {statusOptions.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
  
            {/* Production Status filter */}
            <div className="flex items-center space-x-2 w-full lg:w-auto">
              <span className="text-sm">%%Productiestatus: </span>
              <select
                value={(columnFilters.find((f) => f.id === 'productionstatus')?.value as string) || ''}
                onChange={(e) => {
                  const value = e.target.value;
                  setColumnFilters((prev) => [
                    ...prev.filter((f) => f.id !== 'productionstatus'),
                    ...(value ? [{ id: 'productionstatus', value }] : []),
                  ]);
                }}
                // Using main's classes
                className="border rounded px-2 py-2 bg-white cursor-pointer text-gray-400 [&>option]:text-black
                        focus:text-black w-full lg:w-auto"
                data-cy="status-filter-select" // data-cy from HEAD added (Note: HEAD applied it to production status, double-check if this is correct)
              >
                <option value="">%%Alle statussen</option>
                {productionStatusOptions.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
  
        {/* Table - Using main's structure with wrapper div and header */}
        <div>
          <div className="rounded-md border bg-white border-none drop-shadow-lg drop-shadow-gray-100 w-full">
            <div className="px-7 py-5 text-xl font-bold border-b text-left pb-8">
              %%Machines
            </div>
            <Table className="mb-4 overflow-x-auto">
              <DataTableHeader headerGroups={table.getHeaderGroups()} />
              {/* data-cy from HEAD added to TableBody */}
              <TableBody data-cy="table-body">
                {table.getPaginationRowModel().rows?.length > 0 ? ( // Using getPaginationRowModel like in main
                  table.getPaginationRowModel().rows.map((row) => (
                    <TableRow
                      key={row.original.id}
                      className="group hover:bg-gray-100 h-14 cursor-pointer"
                      data-state={row.getIsSelected() && 'selected'}
                      onClick={(e) => {
                        navigate('/machines/' + row.original.id);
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
          {/* Pagination Buttons - Placed after the table wrapper like in main */}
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