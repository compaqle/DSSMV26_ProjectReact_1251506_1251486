import React, { useEffect } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { carregarAvisosMeteorologicos } from '../actions';
import { AvisoCard, BotaoAcao, CabecalhoEcra, ErroBox } from '../components';
import { useStore } from '../flux';
import { getStores } from '../stores';

const COR_FUNDO = '#000000';
const COR_TEXTO = '#FFFFFF';
const COR_NOTA_BG = '#1B1B1B';
const COR_NOTA_TEXTO = '#CCCCCC';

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
  const avisos = estado.avisos;
  const carregando = estado.carregando;
  const erro = estado.erro;
  const hortasSemCoordenadas = estado.hortasSemCoordenadas;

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
          <ActivityIndicator size="large" color={COR_TEXTO} />
          <Text style={styles.textoEstado}>
            A verificar avisos meteorológicos...
          </Text>
        </View>
      );
    }

    if (erro !== null) {
      return null;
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
            tintColor={COR_TEXTO}
            colors={[COR_TEXTO]}
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COR_FUNDO,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    marginBottom: 0,
  },
  erroWrapper: {
    paddingHorizontal: 16,
  },
  notaBox: {
    backgroundColor: COR_NOTA_BG,
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 12,
    borderRadius: 10,
  },
  notaTexto: {
    color: COR_NOTA_TEXTO,
    fontSize: 13,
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
    color: COR_TEXTO,
    fontSize: 15,
    marginTop: 12,
    textAlign: 'center',
  },
});
