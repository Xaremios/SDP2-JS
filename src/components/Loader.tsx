import {BounceLoader} from 'react-spinners';

export default function Loader() {

  return (
    <div className="absolute inset-0 flex justify-center items-center z-50" data-cy="loader">
      <div className="flex flex-col items-center bg-white p-8 rounded-lg">
        <BounceLoader color="#2B7FFF" />
        <p className="mt-2 text-center text-black">Loading...</p>
      </div>
    </div>
  );
}
