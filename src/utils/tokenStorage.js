
const TOKEN_KEY = 'mpr_token';
const PROFILE_KEY = 'mpr_profile';

export function saveToken(token) { localStorage.setItem(TOKEN_KEY, token); }
export function getToken() { return localStorage.getItem(TOKEN_KEY); }
export function removeToken() { localStorage.removeItem(TOKEN_KEY); }

export function saveProfile(profile) { localStorage.setItem(PROFILE_KEY, JSON.stringify(profile)); }
export function getProfile() { const p = localStorage.getItem(PROFILE_KEY); return p ? JSON.parse(p) : null; }
export function removeProfile() { localStorage.removeItem(PROFILE_KEY); }