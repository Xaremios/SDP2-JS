import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';

export default function NotAuthorized() {
  return (
    <div className="container mx-auto px-4 mt-24">
      <div className="max-w-xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-4">Not authorized!</h1>
        <p className="text-muted-foreground mb-6">Je hebt hier geen toegang toe!</p>

        <Alert variant="destructive">
          <AlertTitle>Toegang geweigerd</AlertTitle>
          <AlertDescription>
            Je hebt geen rechten om deze pagina te bekijken. Neem contact op met de beheerder als je denkt dat dit een fout is.
          </AlertDescription>
        </Alert>
      </div>
    </div>
  );
}
