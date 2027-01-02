import { getOpenPlantbookConfig } from '../config';

const DEFAULT_TIMEOUT_MS = 15000;
const TOKEN_MARGEM_MS = 60000;

let tokenEmMemoria = null;
let tokenExpiraEm = 0;
const cachePesquisas = {};
const cacheDetalhesPorPid = {};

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
    if (error !== null && error !== undefined && error.name === 'AbortError') {
      throw new Error(
        'Tempo limite excedido ao comunicar com o OpenPlantbook.',
      );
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

  const especies = [];
  for (let i = 0; i < resposta.results.length; i += 1) {
    const especie = criarEspecieDeResultado(resposta.results[i]);
    if (especie !== null) {
      especies.push(especie);
    }
  }

  return especies;
}

export async function fetchEspecies(termo) {
  let termoLimpo = '';
  if (typeof termo === 'string') {
    termoLimpo = termo.trim();
  }

  if (termoLimpo === '') {
    return [];
  }

  const chave = termoLimpo.toLowerCase();
  if (Object.prototype.hasOwnProperty.call(cachePesquisas, chave)) {
    return cachePesquisas[chave];
  }

  const token = await obterToken();

  const resposta = await pedidoHttp(
    'GET',
    `/plant/search?alias=${encodeURIComponent(termoLimpo)}&limit=20`,
    undefined,
    { Authorization: `Bearer ${token}` },
  );

  /* exemplo do que é retornado pelo fetchEspecies
  [
    {
      pid: 'ocimum basilicum',
      nomeCientifico: 'Ocimum basilicum',
      apelido: 'sweet basil',
    },
    {
      pid: 'solanum lycopersicum',
      nomeCientifico: 'Solanum lycopersicum',
      apelido: 'tomato',
    },
  ]
  */
  const especies = mapearResposta(resposta);
  cachePesquisas[chave] = especies;
  return especies;
}

function numeroOuNulo(valor) {
  if (typeof valor === 'number' && Number.isFinite(valor)) {
    return valor;
  }
  return null;
}

function textoOuVazio(valor) {
  if (typeof valor !== 'string') {
    return '';
  }
  return valor.trim();
}

export function mapCuidadosFromDto(dto) {
  if (dto === null || dto === undefined || typeof dto !== 'object') {
    return null;
  }

  return {
    minTemp: numeroOuNulo(dto.min_temp),
    maxTemp: numeroOuNulo(dto.max_temp),
    minEnvHumid: numeroOuNulo(dto.min_env_humid),
    maxEnvHumid: numeroOuNulo(dto.max_env_humid),
    minLightLux: numeroOuNulo(dto.min_light_lux),
    maxLightLux: numeroOuNulo(dto.max_light_lux),
    minSoilMoist: numeroOuNulo(dto.min_soil_moist),
    maxSoilMoist: numeroOuNulo(dto.max_soil_moist),
    minSoilEc: numeroOuNulo(dto.min_soil_ec),
    maxSoilEc: numeroOuNulo(dto.max_soil_ec),
    categoria: textoOuVazio(dto.category),
    origem: textoOuVazio(dto.origin),
    imagemUrl: textoOuVazio(dto.image_url),
  };
}

export async function fetchDetalheEspecie(pid) {
  let pidLimpo = '';
  if (typeof pid === 'string') {
    pidLimpo = pid.trim();
  }

  if (pidLimpo === '') {
    return null;
  }

  const chave = pidLimpo.toLowerCase();
  if (Object.prototype.hasOwnProperty.call(cacheDetalhesPorPid, chave)) {
    return cacheDetalhesPorPid[chave];
  }

  const token = await obterToken();
  const pidCodificado = encodeURIComponent(pidLimpo);

  const resposta = await pedidoHttp(
    'GET',
    `/plant/detail/${pidCodificado}/`,
    undefined,
    { Authorization: `Bearer ${token}` },
  );

  /* exemplo do que é retornado pelo fetchDetalheEspecie (cuidados da especie)
  {
    minTemp: 10,
    maxTemp: 32,
    minEnvHumid: 30,
    maxEnvHumid: 80,
    minLightLux: 3500,
    maxLightLux: 60000,
    minSoilMoist: 15,
    maxSoilMoist: 60,
    minSoilEc: 350,
    maxSoilEc: 2000,
    categoria: 'Herb',
    origem: 'India',
    imagemUrl: 'https://...',
  }
  */
  const cuidados = mapCuidadosFromDto(resposta);
  if (cuidados !== null) {
    cacheDetalhesPorPid[chave] = cuidados;
  }
  return cuidados;
}
