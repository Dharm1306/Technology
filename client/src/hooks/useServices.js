import { fetchServices } from '../services/serviceService';
import { useFetch } from './useFetch';

export const useServices = (params = {}) => {
  const serialized = JSON.stringify(params);
  return useFetch(() => fetchServices(params), [serialized]);
};
