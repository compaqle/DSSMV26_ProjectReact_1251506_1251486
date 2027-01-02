import React, { useEffect } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  alternarFiltroTipoAviso,
  carregarAvisosMeteorologicos,
  limparFiltrosAviso,
} from '../actions';
import {
  AvisoCard,
  BotaoAcao,
  CabecalhoEcra,
  ErroBox,
  FiltroTiposAviso,
} from '../components';
import { useStore } from '../flux';
import {
  TiposAviso,
  contarAvisosPorTipo,
  getAvisosFiltrados,
  getStores,
} from '../stores';
import { CORES } from '../theme';

const OPCOES_TIPO = [
  { tipo: TiposAviso.TEMPERATURA_BAIXA, etiqueta: 'Frio', cor: '#1565C0' },
  { tipo: TiposAviso.TEMPERATURA_ALTA, etiqueta: 'Calor', cor: '#D84315' },
  {
    tipo: TiposAviso.HUMIDADE_SOLO_ALTA,
    etiqueta: 'Excesso de humidade',
    cor: '#00695C',
  },
  {
    tipo: TiposAviso.HUMIDADE_SOLO_BAIXA,
    etiqueta: 'Baixa humidade',
    cor: '#A65E00',
  },
];

function construirOpcoesFiltro(avisos) {
  const contagens = contarAvisosPorTipo(avisos);
  return OPCOES_TIPO.map(function associarContagem(opcao) {
    return {
      tipo: opcao.tipo,
      etiqueta: opcao.etiqueta,
      cor: opcao.cor,
      quantidade: contagens[opcao.tipo],
    };
  });
}

function chaveAviso(aviso) {
  return String(aviso.id);
}

function textoHortasSemCoordenadas(quantidade) {
  if (quantidade === 1) {
    return '1 horta sem coordenadas GPS não foi incluída nos avisos.';
  }
  return `${quantidade} hortas sem coordenadas GPS não foram incluídas nos avisos.`;
}

export function AvisosScreen(props) {
  const estado = useStore(getStores().aviso);
  const todosAvisos = estado.avisos;
  const tiposSelecionados = estado.tiposSelecionados;
  const avisos = getAvisosFiltrados(estado);
  const carregando = estado.carregando;
  const erro = estado.erro;
  const hortasSemCoordenadas = estado.hortasSemCoordenadas;
  const opcoesFiltro = construirOpcoesFiltro(todosAvisos);

  useEffect(function carregarAoAbrir() {
    const estadoAtual = getStores().aviso.getState();
    if (estadoAtual.carregando) {
      return;
    }
    if (estadoAtual.ultimaAtualizacao !== null) {
      return;
    }
    if (estadoAtual.erro !== null) {
      return;
    }

    carregarAvisosMeteorologicos();
  }, []);

  function renderAviso(info) {
    return <AvisoCard aviso={info.item} />;
  }

  function renderVazio() {
    if (carregando) {
      return (
        <View style={styles.estadoCentro}>
          <ActivityIndicator size="large" color={CORES.TEXTO} />
          <Text style={styles.textoEstado}>
            A verificar avisos meteorológicos...
          </Text>
        </View>
      );
    }

    if (erro !== null) {
      return null;
    }

    if (todosAvisos.length > 0 && tiposSelecionados.length > 0) {
      return (
        <View style={styles.estadoCentro}>
          <Text style={styles.textoEstado}>
            Sem avisos meteorológicos para os tipos selecionados.
          </Text>
          <BotaoAcao
            titulo="Mostrar todos"
            onPress={limparFiltrosAviso}
            estilo={styles.botaoLimparFiltro}
          />
        </View>
      );
    }

    return (
      <View style={styles.estadoCentro}>
        <Text style={styles.textoEstado}>
          Sem avisos meteorológicos previstos para as tuas plantas.
        </Text>
      </View>
    );
  }

  let textoAtualizar = 'Atualizar';
  if (carregando) {
    textoAtualizar = '...';
  }

  let blocoErro = null;
  if (erro !== null) {
    blocoErro = (
      <View style={styles.erroWrapper}>
        <ErroBox mensagem={erro} onRepetir={carregarAvisosMeteorologicos} />
      </View>
    );
  }

  let blocoNotaGps = null;
  if (!carregando && erro === null && hortasSemCoordenadas > 0) {
    blocoNotaGps = (
      <View style={styles.notaBox}>
        <Text style={styles.notaTexto}>
          {textoHortasSemCoordenadas(hortasSemCoordenadas)}
        </Text>
      </View>
    );
  }

  let blocoFiltros = null;
  if (erro === null && (!carregando || todosAvisos.length > 0)) {
    blocoFiltros = (
      <FiltroTiposAviso
        opcoes={opcoesFiltro}
        tiposSelecionados={tiposSelecionados}
        totalAvisos={todosAvisos.length}
        onAlternarTipo={alternarFiltroTipoAviso}
        onLimparFiltros={limparFiltrosAviso}
      />
    );
  }

  let estiloConteudoLista = styles.listaContent;
  if (avisos.length === 0) {
    estiloConteudoLista = styles.listaVaziaContent;
  }

  let aAtualizar = false;
  if (carregando && avisos.length > 0) {
    aAtualizar = true;
  }

  const acoesCabecalho = (
    <BotaoAcao
      titulo={textoAtualizar}
      onPress={carregarAvisosMeteorologicos}
      desativado={carregando}
      estilo={styles.botaoSecundario}
    />
  );

  return (
    <View style={styles.container}>
      <CabecalhoEcra
        titulo="Avisos Meteorológicos"
        onVoltar={props.onVoltar}
        acoes={acoesCabecalho}
        estilo={styles.header}
      />

      {blocoErro}
      {blocoNotaGps}
      {blocoFiltros}

      <FlatList
        data={avisos}
        keyExtractor={chaveAviso}
        renderItem={renderAviso}
        contentContainerStyle={estiloConteudoLista}
        ListEmptyComponent={renderVazio}
        refreshControl={
          <RefreshControl
            refreshing={aAtualizar}
            onRefresh={carregarAvisosMeteorologicos}
            tintColor={CORES.TEXTO}
            colors={[CORES.TEXTO]}
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: CORES.FUNDO,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    marginBottom: 8,
  },
  botaoSecundario: {
    backgroundColor: CORES.BOTAO_SECUNDARIO,
    borderWidth: 1,
    borderColor: CORES.BORDA_CAMPO,
  },
  erroWrapper: {
    paddingHorizontal: 16,
  },
  notaBox: {
    backgroundColor: CORES.CARTAO,
    borderWidth: 1,
    borderColor: CORES.BORDA,
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 12,
    borderRadius: 10,
  },
  notaTexto: {
    color: CORES.TEXTO_SECUNDARIO,
    fontSize: 13,
    lineHeight: 19,
  },
  listaContent: {
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 24,
  },
  listaVaziaContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 16,
  },
  estadoCentro: {
    alignItems: 'center',
    padding: 16,
  },
  textoEstado: {
    color: CORES.TEXTO_SECUNDARIO,
    fontSize: 15,
    lineHeight: 21,
    marginTop: 12,
    textAlign: 'center',
  },
  botaoLimparFiltro: {
    marginTop: 14,
  },
});
