import { getRestDbConfig } from '../config';

const DEFAULT_TIMEOUT_MS = 15000;

async function restDbRequest(
  path,
  { method = 'GET', body, timeoutMs = DEFAULT_TIMEOUT_MS } = {},
) {
  const { baseUrl, apikey } = getRestDbConfig();
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const controller = new AbortController();
  const timerId = setTimeout(() => controller.abort(), timeoutMs);

  const headers = {
    'x-apikey': apikey,
    Accept: 'application/json',
  };

  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }

  try {
    const response = await fetch(`${baseUrl}${normalizedPath}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });

    const text = await response.text();
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${text || 'Erro no servidor'}`);
    }

    if (!text) {
      return null;
    }

    return JSON.parse(text);
  } catch (error) {
    if (error?.name === 'AbortError') {
      throw new Error('Tempo limite excedido ao comunicar com o RestDB.');
    }
    throw error;
  } finally {
    clearTimeout(timerId);
  }
}

export function restDbGet(path, options) {
  return restDbRequest(path, { ...options, method: 'GET' });
}

export function restDbPost(path, body, options) {
  return restDbRequest(path, { ...options, method: 'POST', body });
}

export function restDbPut(path, body, options) {
  return restDbRequest(path, { ...options, method: 'PUT', body });
}

export function restDbDelete(path, options) {
  return restDbRequest(path, { ...options, method: 'DELETE' });
}
