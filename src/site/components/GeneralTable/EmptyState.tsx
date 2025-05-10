import { TableCell, TableRow } from '@/components/ui/table';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Info } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function EmptyState({ colSpan }: { colSpan: number }) {
  const { t } = useTranslation();

  return (
    <TableRow className="hover:bg-white">
      <TableCell colSpan={colSpan} className="h-24 text-center px-8">
        <Alert data-cy="no_transactions_message" variant="default" 
          className="flex items-center gap-4 bg-blue-50 text-blue-800 border-blue-200">
          <Info className="h-5 w-5 text-blue-600" />
          <div className="text-left">
            <AlertTitle>{t('headsUp')}!</AlertTitle>
            <AlertDescription>{t('noResults')}.</AlertDescription>
          </div>
        </Alert>
      </TableCell>
    </TableRow>
  );
}
