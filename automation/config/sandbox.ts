import { sandbox } from './environment.cjs';
export const web = sandbox('WEB_BASE_URL', 'https://omnipizza-frontend.onrender.com');
export const api = sandbox('API_BASE_URL', 'https://omnipizza-backend.onrender.com');
export const loginPath = '/api/auth/login';
export const profilePath = '/api/auth/profile';
export const marketHeaders = { 'X-Country-Code': 'US', 'X-Language': 'en' };