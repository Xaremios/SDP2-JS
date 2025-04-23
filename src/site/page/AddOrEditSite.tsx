import { useParams } from 'react-router';
import SiteForm from '../components/SiteForm';
import useSWRMutation from 'swr/mutation';
import { getById, save } from '@/api';
import useSWR from 'swr';
import { Site } from '@/types/site';
import AsyncData from '@/components/AsyncData';

export default function AddOrEditSite() {
  const { id } = useParams();

  const {
    data: site,
    error: siteError,
    isLoading: siteLoading,
  } = useSWR<Site>(id ? `sites/${id}` : null, getById);

  const { trigger: saveSite, error: saveError } = useSWRMutation(
    'sites',
    save,
  );

  return (
    <>
      <div className="container w-auto fullheight">
        <div 
          className="relative h-lvh w-lvw p-6 lg:p-18 bg-gray-50"
          style={{
            backgroundImage: 'url("../../../src/assets/images/siteFormBG.png")',
            backgroundSize: '50% 100%',
            backgroundPosition: 'right center',
            backgroundRepeat: 'no-repeat',
          }}>
          {id ? <><h1 className="text-3xl font-bold text-left mb-7">Edit site</h1><h2>{site?.name}</h2></> :
            <><h1 className="text-3xl font-bold text-left mb-7">Add site</h1><h2>Vul onderstaande gegevens in</h2></>}
          <AsyncData error={siteError || saveError} loading={siteLoading}>
            <SiteForm
              site={site}
              saveSite={saveSite}
            />
          </AsyncData>
        </div>
      </div>
    </>
  );  
}
