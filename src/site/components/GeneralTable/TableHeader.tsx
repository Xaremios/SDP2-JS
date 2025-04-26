import { flexRender, HeaderGroup } from '@tanstack/react-table';
import { TableHead, TableHeader, TableRow } from '@/components/ui/table';

type TableHeaderProps<TData> = {
  headerGroups: HeaderGroup<TData>[];
};

export function DataTableHeader<TData>({ headerGroups }: TableHeaderProps<TData>) {
  return (
    <TableHeader>
      {headerGroups.map((headerGroup) => (
        <TableRow key={headerGroup.id}>
          {headerGroup.headers.map((header) => (
            <TableHead className="pl-8 uppercase text-xs text-gray-400" key={header.id}>
              {header.isPlaceholder
                ? null
                : flexRender(
                  header.column.columnDef.header, 
                  header.getContext(),
                )}
            </TableHead>
          ))}
        </TableRow>
      ))}
    </TableHeader>
  );
}
