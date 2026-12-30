import { getRestDbConfig } from '../config';

const DEFAULT_TIMEOUT_MS = 15000;

function normalizarCaminho(path) {
  if (path.startsWith('/')) {
    return path;
  }
  return `/${path}`;
}

async function restDbRequest(path, options) {
  let method = 'GET';
  let body;
  let timeoutMs = DEFAULT_TIMEOUT_MS;

  if (options !== null && options !== undefined) {
    if (options.method !== undefined) {
      method = options.method;
    }
    body = options.body;
    if (options.timeoutMs !== undefined) {
      timeoutMs = options.timeoutMs;
    }
  }

  const config = getRestDbConfig();
  const controller = new AbortController();
  const timerId = setTimeout(function abortar() {
    controller.abort();
  }, timeoutMs);

  const headers = {
    'x-apikey': config.apikey,
    Accept: 'application/json',
  };

  let corpoEnviado;
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
    corpoEnviado = JSON.stringify(body);
  }

  try {
    const response = await fetch(`${config.baseUrl}${normalizarCaminho(path)}`, {
      method,
      headers,
      body: corpoEnviado,
      signal: controller.signal,
    });

    const text = await response.text();

    if (!response.ok) {
      let detalhe = text;
      if (detalhe === '') {
        detalhe = 'Erro no servidor';
      }
      throw new Error(`HTTP ${response.status}: ${detalhe}`);
    }

    if (text === '') {
      return null;
    }
// exemplo da aparencia do que o json.parse(text) retorna
// {
//    _id: '67a1f3b2',
//    nome: 'Horta Sul',
//    localizacao: 'Quintal',
//    latitude: 41.15,
//    longitude: -8.61,
//  }

    return JSON.parse(text);
  } catch (error) {
    if (error !== null && error !== undefined) {
      if (error.name === 'AbortError') {
        throw new Error('Tempo limite excedido ao comunicar com o RestDB.');
      }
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
