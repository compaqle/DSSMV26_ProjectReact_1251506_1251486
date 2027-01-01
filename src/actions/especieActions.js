import { ActionTypes, AppDispatcher } from '../flux';
import { fetchDetalheEspecie, fetchEspecies } from '../services';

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

export async function pesquisarEspecies(termo) {
  AppDispatcher.dispatch({
    type: ActionTypes.ESPECIE_PESQUISAR,
  });

  try {
    const especies = await fetchEspecies(termo);
    AppDispatcher.dispatch({
      type: ActionTypes.ESPECIE_PESQUISADA,
      especies,
    });
  } catch (error) {
    AppDispatcher.dispatch({
      type: ActionTypes.ESPECIE_PESQUISAR_ERRO,
      erro: extrairMensagemErro(error),
    });
  }
}

export function selecionarEspecie(especie) {
  AppDispatcher.dispatch({
    type: ActionTypes.ESPECIE_SELECIONAR,
    especie,
  });
}

export async function carregarDetalheEspecie(pid) {
  if (typeof pid !== 'string' || pid.trim() === '') {
    return;
  }

  const pidLimpo = pid.trim();
  AppDispatcher.dispatch({
    type: ActionTypes.ESPECIE_DETALHE_CARREGAR,
  });

  try {
    const cuidados = await fetchDetalheEspecie(pidLimpo);
    AppDispatcher.dispatch({
      type: ActionTypes.ESPECIE_DETALHE_CARREGADO,
      pid: pidLimpo,
      cuidados,
    });
  } catch (error) {
    AppDispatcher.dispatch({
      type: ActionTypes.ESPECIE_DETALHE_ERRO,
      erro: extrairMensagemErro(error),
    });
  }
}

export function limparPesquisaEspecies() {
  AppDispatcher.dispatch({
    type: ActionTypes.ESPECIE_LIMPAR_PESQUISA,
  });
}
