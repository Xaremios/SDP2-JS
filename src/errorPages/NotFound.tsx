import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <div className="container mx-auto px-4 mt-24">
      <div className="max-w-xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-4"> {t('notFound')} </h1>
        <p className="text-muted-foreground mb-6"> {t('notFoundDescription')}</p>
        <Alert variant="destructive">
          <AlertTitle> {t('404Error')} </AlertTitle>
          <AlertDescription> {t('404ErrorDescription')} </AlertDescription>
        </Alert>
        <Link to='/'>
          <Button className="mt-6 cursor-pointer">
            {t('goHome')}
          </Button>
        </Link>
      </div>
    </div>
  );
}
