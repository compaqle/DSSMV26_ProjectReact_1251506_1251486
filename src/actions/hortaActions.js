import { ActionTypes, AppDispatcher } from '../flux';
import { createHorta, fetchHortas, obterCoordenadas } from '../services';

function mensagemDeErro(erroRecebido, mensagemPorOmissao) {
  if (
    erroRecebido !== null &&
    erroRecebido !== undefined &&
    typeof erroRecebido.message === 'string' &&
    erroRecebido.message !== ''
  ) {
    return erroRecebido.message;
  }

  return mensagemPorOmissao;
}

export async function carregarHortas() {
  AppDispatcher.dispatch({
    type: ActionTypes.HORTA_CARREGAR,
  });

  try {
    const hortas = await fetchHortas();
    AppDispatcher.dispatch({
      type: ActionTypes.HORTA_CARREGADA,
      hortas,
    });
  } catch (error) {
    AppDispatcher.dispatch({
      type: ActionTypes.HORTA_ERRO,
      erro: mensagemDeErro(error, 'Erro ao carregar as hortas.'),
    });
  }
}

export async function adicionarHorta(dadosHorta) {
  AppDispatcher.dispatch({
    type: ActionTypes.HORTA_CRIAR,
  });

  try {
    const horta = await createHorta(dadosHorta);
    AppDispatcher.dispatch({
      type: ActionTypes.HORTA_CRIADA,
      horta,
    });
    return true;
  } catch (error) {
    AppDispatcher.dispatch({
      type: ActionTypes.HORTA_CRIAR_ERRO,
      erro: mensagemDeErro(error, 'Erro ao criar a horta.'),
    });
    return false;
  }
}

export function selecionarHorta(hortaId) {
  AppDispatcher.dispatch({
    type: ActionTypes.HORTA_SELECIONAR,
    hortaId,
  });
}

export async function detetarLocalizacao() {
  AppDispatcher.dispatch({
    type: ActionTypes.HORTA_LOCALIZACAO_DETETAR,
  });

  try {
    const coordenadas = await obterCoordenadas();
    AppDispatcher.dispatch({
      type: ActionTypes.HORTA_LOCALIZACAO_DETETADA,
    });
    return coordenadas;
  } catch (error) {
    AppDispatcher.dispatch({
      type: ActionTypes.HORTA_LOCALIZACAO_ERRO,
      erro: mensagemDeErro(error, 'Não foi possível obter a localização.'),
    });
    return null;
  }
}

export function limparFormularioHorta() {
  AppDispatcher.dispatch({
    type: ActionTypes.HORTA_LIMPAR_FORMULARIO,
  });
}
