import axios from 'axios';
import type { AxiosRequestConfig, AxiosResponse } from 'axios';

export const axiosInstance = axios.create({
  baseURL: '/api/v1/',
});

export const http = async <T>(config: AxiosRequestConfig): Promise<T> => {
  const response: AxiosResponse<T> = await axiosInstance.request(config);

  return response.data;
};
