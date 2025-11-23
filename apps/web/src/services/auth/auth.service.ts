import axios from '@/lib/axios';
import { loginSchema } from '@/schemas/auth.schema';
import { z } from 'zod';


export type LoginInput = z.infer<typeof loginSchema>;

export const authService = {
  async login(data: LoginInput) {
    const res = await axios.post('/auth/login', data);
    return res.data;
  },

  async me() {
    const res = await axios.get('/auth/me');
    return res.data.user;
  },

  async logout() {
    await axios.post('/auth/logout');
  },
};