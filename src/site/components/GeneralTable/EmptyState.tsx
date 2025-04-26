import { TableCell, TableRow } from '@/components/ui/table';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export function EmptyState({ colSpan }: { colSpan: number }) {
  return (
    <TableRow className='hover:bg-white'>
      <TableCell colSpan={colSpan} className="h-24 text-center">
        <Alert data-cy="no_transactions_message" className='border-none'>
          <AlertTitle>%%Heads up!</AlertTitle>
          <AlertDescription>%%No results.</AlertDescription>
        </Alert>
      </TableCell>
    </TableRow>
  );
}
