import api from './client';

export const searchAssets = async (q: string, userId: string) => {
  const res = await api.get('/search', { params: { q, userId } });
  return res.data;
};
