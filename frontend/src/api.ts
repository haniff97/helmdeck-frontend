import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export interface App {
  id: string;
  name: string;
  repo: string;
  branch: string;
  helmChart: string;
  imageRepo: string | null;
  namespace: string;
  createdAt: string;
  deployments: Deployment[];
}

export interface Deployment {
  id: string;
  appId: string;
  commitSha: string;
  commitMsg: string | null;
  commitAuthor: string | null;
  status: 'PENDING' | 'RUNNING' | 'DEPLOYED' | 'FAILED' | 'ROLLED_BACK';
  logs: string | null;
  duration: number | null;
  createdAt: string;
  app?: App;
}

export const getApps = () => api.get<App[]>('/apps').then(r => r.data);
export const getDeployments = () => api.get<Deployment[]>('/deployments').then(r => r.data);
export const getDeployment = (id: string) => api.get<Deployment>(`/deployments/${id}`).then(r => r.data);
