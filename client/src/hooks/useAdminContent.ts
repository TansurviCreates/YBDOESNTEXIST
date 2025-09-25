import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useToast } from './use-toast';
import type { Content, InsertContent, Project, InsertProject, Paper, InsertPaper, Event, InsertEvent, Assignment, InsertAssignment } from '@shared/schema';

const apiRequest = async (url: string, options?: RequestInit) => {
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  });
  
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(error.error || `Request failed: ${response.status}`);
  }
  
  return response.json();
};

// Content hooks
export const useContent = () => {
  return useQuery({
    queryKey: ['content'],
    queryFn: () => apiRequest('/api/content') as Promise<Content[]>,
  });
};

export const useContentByKey = (key: string) => {
  return useQuery({
    queryKey: ['content', key],
    queryFn: () => apiRequest(`/api/content/${key}`) as Promise<Content>,
    enabled: !!key,
  });
};

export const useSaveContent = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: InsertContent) => 
      apiRequest('/api/content', {
        method: 'POST',
        body: JSON.stringify(data),
      }) as Promise<Content>,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['content'] });
      toast({
        title: 'Content saved',
        description: 'Your changes have been saved successfully.',
      });
    },
    onError: (error: Error) => {
      toast({
        title: 'Save failed',
        description: error.message,
        variant: 'destructive',
      });
    },
  });
};

// Project hooks
export const useProjects = () => {
  return useQuery({
    queryKey: ['projects'],
    queryFn: () => apiRequest('/api/projects') as Promise<Project[]>,
  });
};

export const useProject = (id: string) => {
  return useQuery({
    queryKey: ['projects', id],
    queryFn: () => apiRequest(`/api/projects/${id}`) as Promise<Project>,
    enabled: !!id,
  });
};

export const useProjectByNumber = (groupNumber: number) => {
  return useQuery({
    queryKey: ['projects', 'number', groupNumber],
    queryFn: () => apiRequest(`/api/projects/number/${groupNumber}`) as Promise<Project>,
    enabled: groupNumber > 0,
  });
};

export const useSaveProject = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, data }: { id?: string; data: InsertProject }) => {
      if (id) {
        return apiRequest(`/api/projects/${id}`, {
          method: 'PUT',
          body: JSON.stringify(data),
        }) as Promise<Project>;
      } else {
        return apiRequest('/api/projects', {
          method: 'POST',
          body: JSON.stringify(data),
        }) as Promise<Project>;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      toast({
        title: 'Project saved',
        description: 'Project has been saved successfully.',
      });
    },
    onError: (error: Error) => {
      toast({
        title: 'Save failed',
        description: error.message,
        variant: 'destructive',
      });
    },
  });
};

// Paper hooks
export const usePapers = (stream?: string, year?: string) => {
  const queryKey = ['papers'];
  if (stream && year) {
    queryKey.push(stream, year);
  }
  
  return useQuery({
    queryKey,
    queryFn: () => {
      const params = new URLSearchParams();
      if (stream) params.set('stream', stream);
      if (year) params.set('year', year);
      return apiRequest(`/api/papers?${params}`) as Promise<Paper[]>;
    },
  });
};

export const useSavePaper = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: InsertPaper) => 
      apiRequest('/api/papers', {
        method: 'POST',
        body: JSON.stringify(data),
      }) as Promise<Paper>,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['papers'] });
      toast({
        title: 'Paper uploaded',
        description: 'Question paper has been uploaded successfully.',
      });
    },
    onError: (error: Error) => {
      toast({
        title: 'Upload failed',
        description: error.message,
        variant: 'destructive',
      });
    },
  });
};

// Event hooks
export const useEvents = () => {
  return useQuery({
    queryKey: ['events'],
    queryFn: () => apiRequest('/api/events') as Promise<Event[]>,
  });
};

export const useSaveEvent = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, data }: { id?: string; data: InsertEvent }) => {
      if (id) {
        return apiRequest(`/api/events/${id}`, {
          method: 'PUT',
          body: JSON.stringify(data),
        }) as Promise<Event>;
      } else {
        return apiRequest('/api/events', {
          method: 'POST',
          body: JSON.stringify(data),
        }) as Promise<Event>;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['events'] });
      toast({
        title: 'Event saved',
        description: 'Event has been saved successfully.',
      });
    },
    onError: (error: Error) => {
      toast({
        title: 'Save failed',
        description: error.message,
        variant: 'destructive',
      });
    },
  });
};

// Assignment hooks
export const useAssignments = (stream?: string, year?: string) => {
  const queryKey = ['assignments'];
  if (stream && year) {
    queryKey.push(stream, year);
  }
  
  return useQuery({
    queryKey,
    queryFn: () => {
      const params = new URLSearchParams();
      if (stream) params.set('stream', stream);
      if (year) params.set('year', year);
      return apiRequest(`/api/assignments?${params}`) as Promise<Assignment[]>;
    },
  });
};

export const useSaveAssignment = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: InsertAssignment) => 
      apiRequest('/api/assignments', {
        method: 'POST',
        body: JSON.stringify(data),
      }) as Promise<Assignment>,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['assignments'] });
      toast({
        title: 'Assignment saved',
        description: 'Assignment has been saved successfully.',
      });
    },
    onError: (error: Error) => {
      toast({
        title: 'Save failed',
        description: error.message,
        variant: 'destructive',
      });
    },
  });
};