import { useTranslation } from 'react-i18next';

export function Greeting() {
  const { t } = useTranslation();

  const currentHour = new Date().getHours();
  let greeting: string;

  if (currentHour < 12) {
    greeting = t('goodMorning') + '!';
  } else if (currentHour < 18) {
    greeting = t('goodAfternoon') + '!';
  } else {
    greeting = t('goodEvening') + '!';
  }

  return (<span>{greeting}</span>);
}
