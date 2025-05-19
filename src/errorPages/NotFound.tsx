import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AlertCircle } from 'lucide-react';

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <div className="mx-auto px-4 pt-30">
      <div className="max-w-xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-4"> {t('notFound')} </h1>
        <p className="text-muted-foreground mb-6"> {t('notFoundDescription')}</p>
        <Alert className='text-left my-10'>
          <AlertCircle/>
          <AlertTitle> {t('404Error')} </AlertTitle>
          <AlertDescription> {t('404ErrorDescription')} </AlertDescription>
        </Alert>
        <Link to='/'>
          <Button className="cursor-pointer bg-red-700 text-white hover:bg-red-800 mb-30">
            {t('goHome')}
          </Button>
        </Link>
      </div>
    </div>
  );
}
