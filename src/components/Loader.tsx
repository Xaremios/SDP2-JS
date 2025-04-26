import { Spinner } from '../components/ui/spinner';

export default function Loader() {

  return (
    <div className="absolute inset-0 flex justify-center items-center z-50">
      <div className="flex flex-col items-center bg-white p-8 rounded-lg">
        <Spinner size="lg" className="bg-black" />
        <p className="mt-2 text-center text-black">Loading...</p>
      </div>
    </div>
  );
}
