import { ActionTypes, AppDispatcher } from '../flux';
import {
  createPlanta,
  deletePlanta,
  fetchPlantas,
  fetchTodasPlantas,
  tirarFoto,
  updatePlanta,
} from '../services';

function extrairMensagemErro(erroRecebido) {
  if (
    erroRecebido !== null &&
    erroRecebido !== undefined &&
    typeof erroRecebido.message === 'string' &&
    erroRecebido.message !== ''
  ) {
    return erroRecebido.message;
  }

  return null;
}

function mensagemDeErro(erroRecebido, mensagemPorOmissao) {
  const mensagem = extrairMensagemErro(erroRecebido);
  if (mensagem !== null) {
    return mensagem;
  }

  return mensagemPorOmissao;
}

function obterDiarioAtual(planta) {
  if (Array.isArray(planta.diario)) {
    return planta.diario;
  }

  return [];
}

export async function carregarTodasPlantas() {
  AppDispatcher.dispatch({
    type: ActionTypes.PLANTA_CARREGAR,
  });

  try {
    const plantas = await fetchTodasPlantas();
    AppDispatcher.dispatch({
      type: ActionTypes.PLANTA_CARREGADA,
      hortaId: null,
      plantas,
    });
  } catch (error) {
    AppDispatcher.dispatch({
      type: ActionTypes.PLANTA_ERRO,
      erro: mensagemDeErro(error, 'Erro ao carregar as plantas.'),
    });
  }
}

export async function carregarPlantas(hortaId) {
  AppDispatcher.dispatch({
    type: ActionTypes.PLANTA_CARREGAR,
  });

  try {
    const plantas = await fetchPlantas(hortaId);
    AppDispatcher.dispatch({
      type: ActionTypes.PLANTA_CARREGADA,
      hortaId,
      plantas,
    });
  } catch (error) {
    AppDispatcher.dispatch({
      type: ActionTypes.PLANTA_ERRO,
      erro: extrairMensagemErro(error),
    });
  }
}

export async function adicionarPlanta(dadosPlanta) {
  AppDispatcher.dispatch({
    type: ActionTypes.PLANTA_CRIAR,
  });

  try {
    const planta = await createPlanta(dadosPlanta);
    AppDispatcher.dispatch({
      type: ActionTypes.PLANTA_CRIADA,
      planta,
    });
    return true;
  } catch (error) {
    AppDispatcher.dispatch({
      type: ActionTypes.PLANTA_CRIAR_ERRO,
      erro: extrairMensagemErro(error),
    });
    return false;
  }
}

export function selecionarPlanta(plantaId) {
  AppDispatcher.dispatch({
    type: ActionTypes.PLANTA_SELECIONAR,
    plantaId,
  });
}

export async function removerPlanta(plantaId) {
  AppDispatcher.dispatch({
    type: ActionTypes.PLANTA_REMOVER,
  });

  try {
    await deletePlanta(plantaId);
    AppDispatcher.dispatch({
      type: ActionTypes.PLANTA_REMOVIDA,
      plantaId,
    });
    return true;
  } catch (error) {
    AppDispatcher.dispatch({
      type: ActionTypes.PLANTA_REMOVER_ERRO,
      erro: extrairMensagemErro(error),
    });
    return false;
  }
}

export function limparFormularioPlanta() {
  AppDispatcher.dispatch({
    type: ActionTypes.PLANTA_LIMPAR_FORMULARIO,
  });
}

export async function capturarFotoDiario() {
  AppDispatcher.dispatch({
    type: ActionTypes.REGISTO_LIMPAR_ERRO,
  });

  try {
    return await tirarFoto();
  } catch (error) {
    AppDispatcher.dispatch({
      type: ActionTypes.REGISTO_ERRO,
      erro: mensagemDeErro(error, 'Não foi possível tirar a fotografia.'),
    });
    return null;
  }
}

export async function registarRegaPlanta(planta) {
  AppDispatcher.dispatch({
    type: ActionTypes.PLANTA_REGAR,
  });

  try {
    const agora = Date.now();
    const diarioAtual = Array.isArray(planta.diario) ? planta.diario : [];
    const registoRega = {
      texto: 'Planta regada',
      dataHora: agora,
      fotoBase64: '',
    };

    const plantaAtualizada = await updatePlanta({
      ...planta,
      ultimaRega: agora,
      diario: [...diarioAtual, registoRega],
    });

    AppDispatcher.dispatch({
      type: ActionTypes.PLANTA_REGADA,
      planta: plantaAtualizada,
    });
    return true;
  } catch (error) {
    AppDispatcher.dispatch({
      type: ActionTypes.REGISTO_ERRO,
      erro: mensagemDeErro(error, 'Não foi possível registar a rega.'),
    });
    return false;
  }
}

export async function adicionarRegistoDiario(planta, texto, fotoBase64) {
  let textoLimpo = '';
  if (typeof texto === 'string') {
    textoLimpo = texto.trim();
  }

  let fotoLimpa = '';
  if (typeof fotoBase64 === 'string') {
    fotoLimpa = fotoBase64;
  }

  if (textoLimpo === '' && fotoLimpa !== '') {
    textoLimpo = 'Foto adicionada';
  }

  AppDispatcher.dispatch({
    type: ActionTypes.REGISTO_ADICIONAR,
  });

  try {
    const diarioAtual = obterDiarioAtual(planta);
    const novoRegisto = {
      texto: textoLimpo,
      dataHora: Date.now(),
      fotoBase64: fotoLimpa,
    };

    const plantaAtualizada = await updatePlanta({
      ...planta,
      diario: [...diarioAtual, novoRegisto],
    });

    AppDispatcher.dispatch({
      type: ActionTypes.REGISTO_ADICIONADO,
      planta: plantaAtualizada,
    });
    return true;
  } catch (error) {
    AppDispatcher.dispatch({
      type: ActionTypes.REGISTO_ERRO,
      erro: mensagemDeErro(
        error,
        'Não foi possível guardar o registo no diário.',
      ),
    });
    return false;
  }
}

export async function removerRegistoDiario(planta, registoParaApagar) {
  AppDispatcher.dispatch({
    type: ActionTypes.REGISTO_REMOVER,
  });

  try {
    const diarioAtual = obterDiarioAtual(planta);
    const novoDiario = [];
    let jaRemoveu = false;

    for (let i = 0; i < diarioAtual.length; i += 1) {
      const item = diarioAtual[i];
      const eOAlvo =
        item.dataHora === registoParaApagar.dataHora &&
        item.texto === registoParaApagar.texto &&
        item.fotoBase64 === registoParaApagar.fotoBase64;

      if (!jaRemoveu && eOAlvo) {
        jaRemoveu = true;
      } else {
        novoDiario.push(item);
      }
    }

    const plantaAtualizada = await updatePlanta({
      ...planta,
      diario: novoDiario,
    });

    AppDispatcher.dispatch({
      type: ActionTypes.REGISTO_REMOVIDO,
      planta: plantaAtualizada,
    });
    return true;
  } catch (error) {
    AppDispatcher.dispatch({
      type: ActionTypes.REGISTO_ERRO,
      erro: mensagemDeErro(
        error,
        'Não foi possível apagar o registo do diário.',
      ),
    });
    return false;
  }
}

export function limparErroRegisto() {
  AppDispatcher.dispatch({
    type: ActionTypes.REGISTO_LIMPAR_ERRO,
  });
}
