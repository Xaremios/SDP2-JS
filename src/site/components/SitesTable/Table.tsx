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

import { useNavigate } from 'react-router-dom';
import * as React from 'react';

interface HasId {
  id: number | string;
}

interface DataTableProps<TData extends HasId, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
}

export function DataTable<TData extends HasId, TValue>({
  columns,
  data,
}: DataTableProps<TData, TValue>) {

  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);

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

  const toggleActiveFilter = (checked: boolean) => {
    setColumnFilters((prev) => {
      // Verwijder de bestaande 'active' filter
      const withoutActive = prev.filter((f) => f.id !== 'active');
      
      // Voeg de nieuwe filter toe (true of false, afhankelijk van de switch)
      if (checked) return [...withoutActive, { id: 'active', value: true }];
      else return [...withoutActive, { id: 'active', value: false }];
    });
  };

  return (
    <>
      <div className="flex items-center py-4">
        <div className="flex items-center space-x-2">
          <span className="text-sm">%%Actief: </span>
          <Switch
            checked={!!columnFilters.find((f) => f.id === 'active' && f.value === true)}
            onCheckedChange={toggleActiveFilter} // Gebruik de toggle functie hier
          />
        </div>
        <Input
          placeholder="Filter"
          onChange={(e) => table.setGlobalFilter(String(e.target.value))}
        />
      </div>
      <div className="rounded-md border">
        <Table>
          <DataTableHeader headerGroups={table.getHeaderGroups()} />
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && 'selected'}
                  onClick={(e) => {
                    navigate('/sites/' + row.id);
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
