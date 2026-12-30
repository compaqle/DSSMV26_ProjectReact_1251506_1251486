import { getOpenMeteoConfig } from '../config';

const DEFAULT_TIMEOUT_MS = 15000;
const DIAS_PREVISAO = 16;
const VARIAVEIS_HORARIAS = 'temperature_2m,soil_moisture_1_to_3cm';

function eNumeroFinito(valor) {
  return typeof valor === 'number' && Number.isFinite(valor);
}

function validarCoordenadas(latitude, longitude) {
  if (!eNumeroFinito(latitude) || !eNumeroFinito(longitude)) {
    throw new Error('Coordenadas inválidas para obter a meteorologia.');
  }
  if (latitude < -90 || latitude > 90) {
    throw new Error('Latitude inválida para obter a meteorologia.');
  }
  if (longitude < -180 || longitude > 180) {
    throw new Error('Longitude inválida para obter a meteorologia.');
  }
}

function converterDataHoraParaMs(textoData) {
  if (typeof textoData !== 'string') {
    return null;
  }
  const partes = textoData.trim().split('T');
  if (partes.length !== 2) {
    return null;
  }
  const dataPartes = partes[0].split('-');
  const horaPartes = partes[1].split(':');
  if (dataPartes.length !== 3 || horaPartes.length < 2) {
    return null;
  }

  const ano = Number(dataPartes[0]);
  const mes = Number(dataPartes[1]);
  const dia = Number(dataPartes[2]);
  const hora = Number(horaPartes[0]);
  const minuto = Number(horaPartes[1]);
  const valores = [ano, mes, dia, hora, minuto];
  for (let i = 0; i < valores.length; i += 1) {
    if (!Number.isInteger(valores[i])) {
      return null;
    }
  }

  const data = new Date(ano, mes - 1, dia, hora, minuto, 0, 0);
  const timestamp = data.getTime();
  if (!Number.isFinite(timestamp)) {
    return null;
  }

  const mesmaData =
    data.getFullYear() === ano &&
    data.getMonth() === mes - 1 &&
    data.getDate() === dia;
  const mesmaHora = data.getHours() === hora && data.getMinutes() === minuto;
  if (!mesmaData || !mesmaHora) {
    return null;
  }

  return timestamp;
}

function converterHumidadeParaPercentagem(valorSolo) {
  if (!eNumeroFinito(valorSolo)) {
    return null;
  }

  // Open-Meteo devolve humidade volumétrica (0..1 m³/m³); o domínio usa percentagem (0..100).
  const percentagem = Math.round(valorSolo * 10000) / 100;
  if (percentagem < 0 || percentagem > 100) {
    return null;
  }

  return percentagem;
}

export function mapMeteorologiaFromDto(dto) {
  if (dto === null || dto === undefined || typeof dto !== 'object') {
    return [];
  }

  const hourly = dto.hourly;
  if (hourly === null || hourly === undefined || typeof hourly !== 'object') {
    return [];
  }

  const tempos = hourly.time;
  const temperaturas = hourly.temperature_2m;
  const humidadesSolo = hourly.soil_moisture_1_to_3cm;

  if (
    !Array.isArray(tempos) ||
    !Array.isArray(temperaturas) ||
    !Array.isArray(humidadesSolo)
  ) {
    return [];
  }

  const total = Math.min(
    tempos.length,
    temperaturas.length,
    humidadesSolo.length,
  );
  const previsoes = [];

  for (let i = 0; i < total; i += 1) {
    const temperatura = temperaturas[i];
    const humidadeSolo = converterHumidadeParaPercentagem(humidadesSolo[i]);
    const dataHora = converterDataHoraParaMs(tempos[i]);

    if (
      !eNumeroFinito(temperatura) ||
      humidadeSolo === null ||
      dataHora === null
    ) {
      continue;
    }

    previsoes.push({ temperatura, humidadeSolo, dataHora });
  }

  /* exemplo do que é retornado pelo mapMeteorologiaFromDto (uma entrada por hora)
  [
    {
      temperatura: 16.4,
      humidadeSolo: 28.5,
      dataHora: 1735516800000,
    },
    {
      temperatura: 15.8,
      humidadeSolo: 28.1,
      dataHora: 1735520400000,
    },
  ]
  */
  return previsoes;
}

async function pedidoHttp(caminho) {
  const config = getOpenMeteoConfig();
  const controller = new AbortController();
  const timerId = setTimeout(function abortar() {
    controller.abort();
  }, DEFAULT_TIMEOUT_MS);

  try {
    const response = await fetch(`${config.baseUrl}${caminho}`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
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

    let dados;
    try {
      dados = JSON.parse(text);
    } catch (errorJson) {
      throw new Error('Resposta inválida do Open-Meteo.');
    }

    if (dados !== null && typeof dados === 'object' && dados.error === true) {
      let motivo = 'Erro devolvido pelo Open-Meteo.';
      if (typeof dados.reason === 'string' && dados.reason.trim() !== '') {
        motivo = dados.reason.trim();
      }
      throw new Error(motivo);
    }

    return dados;
  } catch (error) {
    if (error !== null && error !== undefined && error.name === 'AbortError') {
      throw new Error('Tempo limite excedido ao comunicar com o Open-Meteo.');
    }
    throw error;
  } finally {
    clearTimeout(timerId);
  }
}

export async function fetchMeteorologia(latitude, longitude) {
  validarCoordenadas(latitude, longitude);

  const latCodificada = encodeURIComponent(String(latitude));
  const lonCodificada = encodeURIComponent(String(longitude));
  const caminho =
    `/forecast?latitude=${latCodificada}` +
    `&longitude=${lonCodificada}` +
    `&hourly=${VARIAVEIS_HORARIAS}` +
    `&forecast_days=${DIAS_PREVISAO}` +
    '&timezone=auto';

  const resposta = await pedidoHttp(caminho);
  return mapMeteorologiaFromDto(resposta);
}
