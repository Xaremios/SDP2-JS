import Loader from './Loader';
import Error from './Error';
import { AxiosError } from 'axios';
import { ReactNode } from 'react';

interface AsyncDataProps{
  loading: boolean,
  error: Error | AxiosError,
  children: ReactNode
}

export default function AsyncData({ loading, error, children }: AsyncDataProps) {
  if(loading) {
    return <Loader />;
  }

  return (
    <>
      <Error error={error} />
      {children}
    </>
  );
};
