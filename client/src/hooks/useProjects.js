import { fetchProjects } from '../services/projectService';
import { useFetch } from './useFetch';

export const useProjects = (params = {}) => {
  const serialized = JSON.stringify(params);
  return useFetch(() => fetchProjects(params), [serialized]);
};
