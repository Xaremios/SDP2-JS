import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

export default function NotFound() {

  return (
    <div className="container mx-auto px-4 mt-24">
      <div className="max-w-xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-4">Pagina niet gevonden</h1>
        <p className="text-muted-foreground mb-6">De pagina die je zoekt bestaat niet (404).</p>

        <Alert variant="destructive">
          <AlertTitle>404 Fout</AlertTitle>
          <AlertDescription>
            We konden de gevraagde pagina niet vinden. Controleer de URL of ga terug naar de startpagina.
          </AlertDescription>
        </Alert>
        <Link to='/'>
          <Button className="mt-6">
            Ga terug naar home
          </Button>
        </Link>
      </div>
    </div>
  );
}
