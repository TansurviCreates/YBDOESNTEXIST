import { useQuery } from '@tanstack/react-query';
import type { Content } from '@shared/schema';

const apiRequest = async (url: string): Promise<any> => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
  return response.json();
};

export const useDynamicContent = (key: string, defaultValue = '') => {
  return useQuery({
    queryKey: ['content', key],
    queryFn: () => apiRequest(`/api/content/${key}`) as Promise<Content>,
    select: (data) => data?.value || defaultValue,
    retry: false,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useAllContent = () => {
  return useQuery({
    queryKey: ['content'],
    queryFn: () => apiRequest('/api/content') as Promise<Content[]>,
    staleTime: 5 * 60 * 1000,
  });
};