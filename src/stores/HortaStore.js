import { ActionTypes, AppDispatcher, FluxStore } from '../flux';

const initialState = {
  hortas: [],
  hortaSelecionadaId: null,
  carregando: false,
  erro: null,
  aCriar: false,
  erroCriar: null,
  aDetetarLocalizacao: false,
  erroLocalizacao: null,
};

function mensagemDeErro(erroRecebido, mensagemPorOmissao) {
  if (typeof erroRecebido === 'string' && erroRecebido !== '') {
    return erroRecebido;
  }
  return mensagemPorOmissao;
}

function existeHorta(hortas, hortaId) {
  return hortas.some(function mesmaHorta(horta) {
    return horta.id === hortaId;
  });
}

function hortaReducer(state = initialState, action) {
  if (!action) {
    return state;
  }

  switch (action.type) {
    case ActionTypes.HORTA_CARREGAR:
      return {
        ...state,
        carregando: true,
        erro: null,
      };
    case ActionTypes.HORTA_CARREGADA: {
      let hortas = [];
      if (Array.isArray(action.hortas)) {
        hortas = action.hortas;
      }

      let hortaSelecionadaId = null;
      if (state.hortaSelecionadaId !== null) {
        if (existeHorta(hortas, state.hortaSelecionadaId)) {
          hortaSelecionadaId = state.hortaSelecionadaId;
        }
      }

      return {
        ...state,
        hortas,
        hortaSelecionadaId,
        carregando: false,
        erro: null,
      };
    }
    case ActionTypes.HORTA_ERRO:
      return {
        ...state,
        carregando: false,
        erro: mensagemDeErro(action.erro, 'Erro ao carregar as hortas.'),
      };
    case ActionTypes.HORTA_CRIAR:
      return {
        ...state,
        aCriar: true,
        erroCriar: null,
      };
    case ActionTypes.HORTA_CRIADA: {
      const novaHorta = action.horta;
      let hortas = state.hortas;

      if (novaHorta !== null && novaHorta !== undefined) {
        if (!existeHorta(state.hortas, novaHorta.id)) {
          hortas = [...state.hortas, novaHorta];
        }
      }

      return {
        ...state,
        hortas,
        aCriar: false,
        erroCriar: null,
      };
    }
    case ActionTypes.HORTA_CRIAR_ERRO:
      return {
        ...state,
        aCriar: false,
        erroCriar: mensagemDeErro(action.erro, 'Erro ao criar a horta.'),
      };
    case ActionTypes.HORTA_SELECIONAR: {
      let hortaId = action.hortaId;
      if (hortaId === undefined) {
        hortaId = null;
      }

      return {
        ...state,
        hortaSelecionadaId: hortaId,
      };
    }
    case ActionTypes.HORTA_LOCALIZACAO_DETETAR:
      return {
        ...state,
        aDetetarLocalizacao: true,
        erroLocalizacao: null,
      };
    case ActionTypes.HORTA_LOCALIZACAO_DETETADA:
      return {
        ...state,
        aDetetarLocalizacao: false,
        erroLocalizacao: null,
      };
    case ActionTypes.HORTA_LOCALIZACAO_ERRO:
      return {
        ...state,
        aDetetarLocalizacao: false,
        erroLocalizacao: mensagemDeErro(
          action.erro,
          'Não foi possível obter a localização.',
        ),
      };
    default:
      return state;
  }
}

export function getHortaSelecionada(state) {
  if (
    state.hortaSelecionadaId === null ||
    state.hortaSelecionadaId === undefined
  ) {
    return null;
  }

  const horta = state.hortas.find(function mesmaHorta(item) {
    return item.id === state.hortaSelecionadaId;
  });

  if (horta === undefined) {
    return null;
  }

  return horta;
}

export function criarHorta(params) {
  let id = null;
  if (params.id !== null && params.id !== undefined) {
    id = params.id;
  }

  let localizacao = null;
  if (params.localizacao !== null && params.localizacao !== undefined) {
    const texto = params.localizacao.trim();
    if (texto !== '') {
      localizacao = texto;
    }
  }

  return {
    id,
    nome: params.nome.trim(),
    localizacao,
    latitude: params.latitude,
    longitude: params.longitude,
  };
}

export function getNomeHorta(horta) {
  return horta.nome;
}

export function setNomeHorta(horta, nome) {
  return { ...horta, nome: nome.trim() };
}

export function setLocalizacaoHorta(horta, latitude, longitude, localizacao) {
  let localizacaoNormalizada = null;
  if (localizacao !== null && localizacao !== undefined) {
    const texto = localizacao.trim();
    if (texto !== '') {
      localizacaoNormalizada = texto;
    }
  }

  return {
    ...horta,
    latitude,
    longitude,
    localizacao: localizacaoNormalizada,
  };
}

export function criarHortaStore() {
  return new FluxStore(AppDispatcher, hortaReducer, initialState);
}
