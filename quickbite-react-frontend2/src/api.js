import axios from 'axios';

const FALLBACK = import.meta.env.VITE_API_BASE || '/api';
const API_BASE = FALLBACK.replace(/\/$/, '');

async function safeGet(url){
  try {
    const r = await axios.get(url);
    return r.data;
  } catch (e){
    console.warn('API GET failed:', url, e?.response?.status);
    return null;
  }
}

export async function fetchVendors(q='', cuisine=''){
  const params = {};
  if(q) params.q = q;
  if(cuisine) params.cuisine = cuisine;
  const qstr = new URLSearchParams(params).toString();
  const path = `${API_BASE}/vendors${qstr?('?'+qstr):''}`;
  return await safeGet(path);
}

export async function fetchVendor(id){
  return await safeGet(`${API_BASE}/vendors/${id}`);
}

export async function postOrder(payload){
  try{
    const r = await axios.post(`${API_BASE}/orders`, payload);
    return r.data;
  }catch(e){
    console.warn('postOrder failed', e?.response?.status);
    return null;
  }
}

export async function authRegister(body){
  try {
    const r = await axios.post(`${API_BASE}/auth/register`, body);
    return r.data;
  } catch(e){
    console.warn('authRegister failed', e?.response?.status);
    return null;
  }
}

export async function authLogin(body){
  try {
    const r = await axios.post(`${API_BASE}/auth/login`, body);
    return r.data;
  } catch(e){
    console.warn('authLogin failed', e?.response?.status);
    return null;
  }
}
