import { AxiosError, isAxiosError } from 'axios';

interface ErrorProps {
  error: Error | AxiosError
}

export default function Error({ error }: ErrorProps) {
  if (isAxiosError(error)) {
    return (
      <div className="absolute inset-0 bg-black/75 flex justify-center items-center z-50" data-cy="axios_error_message">
        <div className="bg-white p-6 rounded-lg shadow-lg max-w-lg w-full">
          <h4 className="text-xl font-semibold mb-1">Oops, something went wrong</h4>
          <p className="text-red-600">
            {error?.response?.data?.message || error.message}
            {error?.response?.data?.details && (
              <>
                :<br />
                {JSON.stringify(error.response.data.details)}
              </>
            )}
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="absolute inset-0 bg-black/50 flex justify-center items-center z-50">
        <div className="bg-white p-6 rounded-lg shadow-lg max-w-lg w-full">
          <h4 className="alert-heading text-xl font-semibold mb-2">An unexpected error occured</h4>
          {error.message || JSON.stringify(error)}
        </div>
      </div>
    );
  }

  return null;
}
