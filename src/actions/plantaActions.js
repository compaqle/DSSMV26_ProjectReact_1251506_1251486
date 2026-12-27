import { ActionTypes, AppDispatcher } from '../flux';
import { createPlanta, deletePlanta, fetchPlantas } from '../services';

function mensagemDeErro(erroRecebido, mensagemPorOmissao) {
  if (erroRecebido !== null && erroRecebido !== undefined) {
    if (
      typeof erroRecebido.message === 'string' &&
      erroRecebido.message !== ''
    ) {
      return erroRecebido.message;
    }
  }

  return mensagemPorOmissao;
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
      erro: mensagemDeErro(error, 'Erro ao carregar as plantas.'),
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
      erro: mensagemDeErro(error, 'Erro ao criar a planta.'),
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
      erro: mensagemDeErro(error, 'Não foi possível apagar a planta.'),
    });
    return false;
  }
}

export function limparFormularioPlanta() {
  AppDispatcher.dispatch({
    type: ActionTypes.PLANTA_LIMPAR_FORMULARIO,
  });
}
