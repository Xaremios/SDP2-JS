import axiosRoot from 'axios';
import {JWT_TOKEN_KEY} from '../contexts/Auth.context';

const baseUrl = import.meta.env.VITE_API_URL;

export const axios = axiosRoot.create({
  baseURL: baseUrl,
});

axios.interceptors.request.use((config) => {
  const token = localStorage.getItem(JWT_TOKEN_KEY);
  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`;
  }
  return config;
});

axios.interceptors.response.use(
  (response) => {
    // Any status code that lie within the range of 2xx cause this function to trigger
    return response;
  },
  (error) => {
    // Any status codes that fall outside the range of 2xx cause this function to trigger

    if (error.response?.status === 401) {
      // Check if the backend specifically indicated the token expired
      const isExpiredToken =
                error.response.data?.message === 'The token has expired' ||
                error.response.data?.code === 'UNAUTHORIZED';

      if (isExpiredToken) {
        // Dispatch a custom event that the AuthProvider can listen for
        // This avoids directly calling React context functions from the API layer
        window.dispatchEvent(new CustomEvent('tokenExpired'));
      }
    }

    return Promise.reject(error);
  },
);

export async function save<T extends { id?: number }>(
  url: string,
  { arg }: { arg: T },
) {
  const { id, ...data } = arg;
  await axios({
    method: id ? 'PUT' : 'POST',
    url: `${url}/${id ?? ''}`,
    data,
  });
}

export async function getAll(url: string) {
  const { data } = await axios.get(url);
  return data.items;
}

export async function getAllWithCount(url: string) {
  const { data } = await axios.get(url);
  return data;
}

export async function getById(url: string) {
  const {data} = await axios.get(url);
  return data;
}

export const post = async <T>(url: string, {arg}: { arg: T }) => {
  const {data} = await axios.post(url, arg);
  return data;
};

/*
export const save = async <T extends { id?: number }>(
  url: string,
  { arg: { id, ...data } }: { arg: T },
): Promise<void> => {
  await axios({
    method: id ? 'PUT' : 'POST',
    url: id ? `${url}/${id}` : url,
    data,
  });
};*/
