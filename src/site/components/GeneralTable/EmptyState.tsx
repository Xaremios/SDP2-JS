import { TableCell, TableRow } from '@/components/ui/table';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export function EmptyState({ colSpan }: { colSpan: number }) {
  return (
    <TableRow>
      <TableCell colSpan={colSpan} className="h-24 text-center">
        <Alert data-cy="no_transactions_message">
          <AlertTitle>Heads up!</AlertTitle>
          <AlertDescription>%%No results.</AlertDescription>
        </Alert>
      </TableCell>
    </TableRow>
  );
}
