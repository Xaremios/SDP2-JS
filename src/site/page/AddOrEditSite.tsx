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
      {id ? <><h1>Edit site</h1><h2>{site?.name}</h2></> : <><h1>Add site</h1><h2>Vul onderstaande gegevens in</h2></>}
      <AsyncData error={siteError || saveError} loading={siteLoading}>
        <SiteForm
          site={site}
          saveSite={saveSite}
        />
      </AsyncData>
    </>
  );
}
