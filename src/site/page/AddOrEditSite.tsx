import { useParams } from 'react-router';
import SiteForm from '../components/SiteForm';
import useSWRMutation from 'swr/mutation';
import { getById, save } from '@/api';
import useSWR from 'swr';
import { Site } from '@/types/site';
import AsyncData from '@/components/AsyncData';
import { useTranslation } from 'react-i18next';
import SiteFormBg from '@/assets/images/siteFormBG.png';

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

  const { t } = useTranslation();

  return (
    <div 
      className="relative p-6 pb-20 lg:p-18 bg-gray-50"
      style={{
        backgroundImage: `url(${SiteFormBg})`,
        backgroundSize: 'contain',
        backgroundPosition: 'right center',
        backgroundRepeat: 'no-repeat',
      }}>
      {id ? <><h1 className="text-3xl font-bold text-left mb-7">{t('editSite')}</h1></> :
        <><h1 className="text-3xl font-bold text-left mb-7">{t('addSite')}</h1></>}
      <AsyncData error={siteError || saveError} loading={siteLoading}>
        <SiteForm
          site={site}
          saveSite={saveSite}
        />
      </AsyncData>
    </div>
  );  
}
