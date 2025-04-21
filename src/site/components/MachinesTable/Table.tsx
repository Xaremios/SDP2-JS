import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table';

import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from '@/components/ui/table';
import { DataTableHeader } from '../GeneralTable/TableHeader';
import { EmptyState } from '../GeneralTable/EmptyState';
import { useNavigate } from 'react-router-dom';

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

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const navigate = useNavigate();

  return (
    <div className="rounded-md border" data-cy="machines-table">
      <div className="px-4 py-2 text-xl font-semibold border-b">
        %%Machines
      </div>
      <Table>
        <DataTableHeader headerGroups={table.getHeaderGroups()} />
        <TableBody data-cy="machines-table-body">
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
  );
}
