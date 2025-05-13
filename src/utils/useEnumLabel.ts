import { useTranslation } from 'react-i18next';

type EnumLike = { 
  [key: string]: string | number 
};

export function useEnumLabel<T extends EnumLike>(enumname: string) {
  const { t } = useTranslation();

  return (value: T[keyof T]): string => {
    return t(`${enumname}.${value}`, { defaultValue: String(value) });
  };
}