import { getOpenPlantbookConfig } from '../config';

const DEFAULT_TIMEOUT_MS = 15000;
const TOKEN_MARGEM_MS = 60000;

let tokenEmMemoria = null;
let tokenExpiraEm = 0;

async function pedidoHttp(metodo, caminho, corpo, headersExtra) {
  const config = getOpenPlantbookConfig();
  const controller = new AbortController();
  const timerId = setTimeout(function abortar() {
    controller.abort();
  }, DEFAULT_TIMEOUT_MS);

  const headers = {
    Accept: 'application/json',
    ...headersExtra,
  };

  try {
    const response = await fetch(`${config.baseUrl}${caminho}`, {
      method: metodo,
      headers,
      body: corpo,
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

    try {
      return JSON.parse(text);
    } catch (errorJson) {
      throw new Error('Resposta inválida do OpenPlantbook.');
    }
  } catch (error) {
    if (error !== null && error !== undefined) {
      if (error.name === 'AbortError') {
        throw new Error(
          'Tempo limite excedido ao comunicar com o OpenPlantbook.',
        );
      }
    }
    throw error;
  } finally {
    clearTimeout(timerId);
  }
}

async function obterToken() {
  if (tokenEmMemoria !== null && Date.now() < tokenExpiraEm) {
    return tokenEmMemoria;
  }

  const config = getOpenPlantbookConfig();
  const corpo =
    'grant_type=client_credentials' +
    `&client_id=${encodeURIComponent(config.clientId)}` +
    `&client_secret=${encodeURIComponent(config.clientSecret)}`;

  const resposta = await pedidoHttp('POST', '/token/', corpo, {
    'Content-Type': 'application/x-www-form-urlencoded',
  });

  if (
    resposta === null ||
    typeof resposta.access_token !== 'string' ||
    resposta.access_token === ''
  ) {
    throw new Error('O OpenPlantbook não devolveu um token de acesso válido.');
  }

  let segundosDeValidade = Number(resposta.expires_in);
  if (!Number.isFinite(segundosDeValidade)) {
    segundosDeValidade = 3600;
  }

  tokenEmMemoria = resposta.access_token;
  tokenExpiraEm = Date.now() + segundosDeValidade * 1000 - TOKEN_MARGEM_MS;

  return tokenEmMemoria;
}

function criarEspecieDeResultado(item) {
  if (item === null || item === undefined) {
    return null;
  }

  let pid = '';
  if (typeof item.pid === 'string') {
    pid = item.pid.trim();
  }
  if (pid === '') {
    return null;
  }

  let nomeCientifico = pid;
  if (typeof item.display_pid === 'string') {
    const display = item.display_pid.trim();
    if (display !== '') {
      nomeCientifico = display;
    }
  }

  let apelido = '';
  if (typeof item.alias === 'string') {
    apelido = item.alias.trim();
  }

  return { pid, nomeCientifico, apelido };
}

function mapearResposta(resposta) {
  if (
    resposta === null ||
    resposta === undefined ||
    !Array.isArray(resposta.results)
  ) {
    return [];
  }

  return resposta.results
    .map(function mapear(item) {
      return criarEspecieDeResultado(item);
    })
    .filter(function temEspecie(especie) {
      return especie !== null;
    });
}

export async function fetchEspecies(termo) {
  let termoLimpo = '';
  if (typeof termo === 'string') {
    termoLimpo = termo.trim();
  }

  if (termoLimpo === '') {
    return [];
  }

  const token = await obterToken();

  const resposta = await pedidoHttp(
    'GET',
    `/plant/search?alias=${encodeURIComponent(termoLimpo)}&limit=20`,
    undefined,
    { Authorization: `Bearer ${token}` },
  );

  return mapearResposta(resposta);
}
