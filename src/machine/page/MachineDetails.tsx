import {useParams} from 'react-router-dom';
import useSWR from 'swr';
import AsyncData from '@/components/AsyncData.tsx';
import { getById } from '@/api';

export default function MachineDetails() {

  const { id } = useParams();
  const numericId = id && !isNaN(Number(id)) ? Number(id) : null;

  const { 
    data: machine, 
    isLoading: isLoadingMachine, 
    error: errorMachine, 
  } = useSWR(numericId ? `machines/${id}` : null, getById);

  return (
    <div className="container w-auto fullheight">
      <AsyncData 
        loading={isLoadingMachine}
        error={errorMachine}
      >
        <div className="flex flex-col lg:flex-row md:h-lvh w-lvw">
          {/* Sidebar */}
          <div className="w-full lg:w-[40%] lg:min-w-1/3 xl:min-w-1/4 bg-white lg:p-10 text-left flex flex-col">
            <div className="order-2 lg:order-1 px-10 pt-8 lg:px-0 lg:pt-6">
              <button
                onClick={() => window.history.back()}
                className="text-sm text-gray-300 hover:underline cursor-pointer font-medium pb-3"
              > ← %%Ga terug </button>

              <div className="flex items-center pb-3 lg:pb-6">
                <h2 className="text-3xl font-bold">{machine?.name}</h2>
                <div className={`w-5 h-5 mt-0.5 rounded-full ml-3 mr-2 min-w-5
                ${machine?.name ? 'bg-green-500' : 'bg-red-500'}`}></div>
              </div>
            </div>
            <div className="order-3 lg:order-3 p-10 lg:p-0 flex flex-col md:flex-row lg:flex-col">
              <div className="md:mr-auto lg:mr-0">
                <h3 className="text-sm text-gray-700 lg:pt-8 font-normal">%%Technieker:</h3>
                <div className="flex items-center space-x-2 bg-gray-100 md:bg-transparent p-4 py-3 md:p-0 mt-4 md:mt-0 
                rounded-xl md:rounded-none">
                  <div className="w-8 h-8 bg-red-700 text-red-300 rounded-sm flex items-center 
                  justify-center text-sm font-medium p-5 my-2 mr-3">
                    {machine?.User?.firstname?.charAt(0)}.{machine?.User?.lastname?.charAt(0)}.
                  </div>
                  <p className="text-sm font-bold text-gray-600">
                    {machine?.User?.firstname} {machine?.User?.lastname}
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* Image, info and cta maintenance */}
        </div>
      </AsyncData>
    </div>
  );
}