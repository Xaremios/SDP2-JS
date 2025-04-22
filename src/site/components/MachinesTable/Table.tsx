import {
  ColumnDef,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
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

import { machineStatus } from '../../../utils/machineStatus';
import { productionStatus } from '../../../utils/productionStatus';

import { useNavigate } from 'react-router-dom';
import * as React from 'react';

// Interfaces
// ==========
interface HasId {
  id: number | string;
}

interface DataTableProps<TData extends HasId, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
}

// DataTable
// =========
export function DataTable<TData extends HasId, TValue>({
  columns,
  data,
}: DataTableProps<TData, TValue>) {

  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([
    { id: 'active', value: true },
  ]);

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnFiltersChange: setColumnFilters,
    globalFilterFn: 'includesString',
    state: {
      columnFilters,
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
      {/* Filters */}
      <div className="flex items-center py-4">
        <div className="flex items-center space-x-2">
          <span className="text-sm">%%Actief: </span>
          <Switch
            checked={!!columnFilters.find((f) => f.id === 'active' && f.value === true)}
            onCheckedChange={toggleActiveFilter}
          />
        </div>
        <Input
          placeholder="Filter"
          onChange={(e) => table.setGlobalFilter(String(e.target.value))}
        />
        <div className="flex items-center space-x-2">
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
            className="border rounded px-2 py-1"
          >
            <option value="">%%Alle statussen</option>
            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center space-x-2">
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
            className="border rounded px-2 py-1"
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
      
      {/* Table */}
      <div className="rounded-md border">
        <div className="px-4 py-2 text-xl font-semibold border-b">
          %%Machines
        </div>
        <Table>
          <DataTableHeader headerGroups={table.getHeaderGroups()} />
          <TableBody>
            {table.getRowModel().rows?.length > 0 ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.original.id}
                  className="group hover:bg-gray-100"
                  data-state={row.getIsSelected() && 'selected'}
                  onClick={(e) => {
                    navigate('/machines/' + row.original.id);
                    e.stopPropagation();
                  }}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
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
    </>
  );
}
