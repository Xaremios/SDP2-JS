import { isAxiosError, AxiosError } from 'axios';
import { useAuth } from '../../contexts/auth';

interface ErrorProps {
  error: AxiosError | Error | null;
}

export default function Error({ error }: ErrorProps) {
  const { logout } = useAuth();
  if (isAxiosError(error)) {
    if (error.response?.data?.message === 'The token has expired') {
      const customErrorMessage = 'Sessie is verlopen. Log opnieuw in.';
      setTimeout(() => {
        window.location.href = '/login';
        logout();
      }, 5000);
      return (
        <div className='alert alert-danger' data-cy='expired-token-error'>
          <h4 className='alert-heading'>Oops, er ging iets mis!</h4>
          <p>{customErrorMessage}</p>
        </div>
      );
    } else {
      return (
        <div className='alert alert-danger' data-cy='axios_error_message'>
          <h4 className='alert-heading'>Oops, something went wrong</h4>
          <p>
            {error?.response?.data?.message || error.message}
            {error?.response?.data?.details && (
              <>
                :
                <br />
                {JSON.stringify(error.response.data.details)}
              </>
            )}
          </p>
        </div>
      );
    }
  }

  if (error) {
    return (
      <div className='alert alert-danger' data-cy='generic-error-message'>
        <h4 className='alert-heading'>An unexpected error occured</h4>
        {error.message || JSON.stringify(error)}
      </div>
    );
  }

  return null;
}