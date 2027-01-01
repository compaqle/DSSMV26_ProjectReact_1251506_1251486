import { ActionTypes, AppDispatcher } from '../flux';
import {
  fetchDetalheEspecie,
  fetchHortas,
  fetchMeteorologia,
  fetchPlantas,
} from '../services';

function extrairMensagemErro(erroRecebido) {
  if (erroRecebido !== null && erroRecebido !== undefined) {
    if (
      typeof erroRecebido.message === 'string' &&
      erroRecebido.message !== ''
    ) {
      return erroRecebido.message;
    }
  }

  return null;
}

function temCoordenadasValidas(horta) {
  if (horta === null || horta === undefined) {
    return false;
  }

  return (
    typeof horta.latitude === 'number' &&
    Number.isFinite(horta.latitude) &&
    typeof horta.longitude === 'number' &&
    Number.isFinite(horta.longitude)
  );
}

async function obterCuidadosComCache(pid, cache) {
  if (typeof pid !== 'string') {
    return null;
  }

  const pidLimpo = pid.trim();
  if (pidLimpo === '') {
    return null;
  }

  if (Object.prototype.hasOwnProperty.call(cache, pidLimpo)) {
    return cache[pidLimpo];
  }

  try {
    const cuidados = await fetchDetalheEspecie(pidLimpo);
    cache[pidLimpo] = cuidados;
    return cuidados;
  } catch (error) {
    cache[pidLimpo] = null;
    return null;
  }
}

async function obterPrevisoesHorta(horta) {
  AppDispatcher.dispatch({
    type: ActionTypes.METEOROLOGIA_CARREGAR,
  });

  try {
    const previsoes = await fetchMeteorologia(horta.latitude, horta.longitude);
    AppDispatcher.dispatch({
      type: ActionTypes.METEOROLOGIA_CARREGADA,
      hortaId: horta.id,
      previsoes,
    });
    return { ok: true, previsoes, erro: null };
  } catch (error) {
    const erro = extrairMensagemErro(error);
    AppDispatcher.dispatch({
      type: ActionTypes.METEOROLOGIA_ERRO,
      erro,
    });
    return { ok: false, previsoes: [], erro };
  }
}

async function avaliarPlantasDaHorta(horta, previsoes, cacheCuidados) {
  let plantas = [];
  try {
    plantas = await fetchPlantas(horta.id);
  } catch (error) {
    return [];
  }

  const avaliacoesHorta = [];
  for (let i = 0; i < plantas.length; i += 1) {
    const planta = plantas[i];
    if (planta === null || planta === undefined) {
      continue;
    }

    const cuidados = await obterCuidadosComCache(planta.pid, cacheCuidados);
    if (cuidados === null) {
      continue;
    }

    avaliacoesHorta.push({
      horta,
      planta,
      cuidados,
      previsoes,
    });
  }

  /* exemplo de cada objeto dentro de avaliacoesHorta
  [
    {
      horta: { id: '67a1f3b2', nome: 'Horta Sul', latitude: 41.15, longitude: -8.61 },
      planta: { id: '67b2c4a1', nome: 'Manjericão', pid: 'ocimum basilicum', ... },
      cuidados: { minTemp: 10, maxTemp: 32, minSoilMoist: 15, maxSoilMoist: 60, ... },
      previsoes: [{ temperatura: 16.4, humidadeSolo: 28.5, dataHora: 1735516800000 }, ...],
    },
  ]
  */
  return avaliacoesHorta;
}

export async function carregarAvisosMeteorologicos() {
  AppDispatcher.dispatch({
    type: ActionTypes.AVISO_CARREGAR,
  });

  let hortas = [];
  try {
    hortas = await fetchHortas();
  } catch (error) {
    AppDispatcher.dispatch({
      type: ActionTypes.AVISO_ERRO,
      erro: extrairMensagemErro(error),
    });
    return;
  }

  const avaliacoes = [];
  const cacheCuidados = {};
  let hortasSemCoordenadas = 0;
  let hortasComCoordenadas = 0;
  let falhasMeteo = 0;
  let ultimoErroMeteo = null;

  for (let i = 0; i < hortas.length; i += 1) {
    const horta = hortas[i];
    if (!temCoordenadasValidas(horta)) {
      hortasSemCoordenadas += 1;
      continue;
    }

    hortasComCoordenadas += 1;
    const resultadoMeteo = await obterPrevisoesHorta(horta);
    if (!resultadoMeteo.ok) {
      falhasMeteo += 1;
      ultimoErroMeteo = resultadoMeteo.erro;
      continue;
    }

    const avaliacoesHorta = await avaliarPlantasDaHorta(
      horta,
      resultadoMeteo.previsoes,
      cacheCuidados,
    );
    for (let j = 0; j < avaliacoesHorta.length; j += 1) {
      avaliacoes.push(avaliacoesHorta[j]);
    }
  }

  if (hortasComCoordenadas > 0 && falhasMeteo === hortasComCoordenadas) {
    AppDispatcher.dispatch({
      type: ActionTypes.AVISO_ERRO,
      erro: ultimoErroMeteo,
    });
    return;
  }

  AppDispatcher.dispatch({
    type: ActionTypes.AVISO_CARREGADO,
    avaliacoes,
    agora: Date.now(),
    hortasSemCoordenadas,
  });
}

export function alternarFiltroTipoAviso(tipo) {
  AppDispatcher.dispatch({
    type: ActionTypes.AVISO_ALTERNAR_FILTRO_TIPO,
    tipo,
  });
}

export function limparFiltrosAviso() {
  AppDispatcher.dispatch({
    type: ActionTypes.AVISO_LIMPAR_FILTROS,
  });
}
