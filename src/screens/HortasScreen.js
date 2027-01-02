import React, { useEffect } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { carregarHortas, selecionarHorta } from '../actions';
import { BotaoAcao, CabecalhoEcra, ErroBox, HortaCard } from '../components';
import { useStore } from '../flux';
import { getStores } from '../stores';
import { CORES } from '../theme';

function chaveHorta(horta) {
  return String(horta.id);
}

export function HortasScreen(props) {
  const estado = useStore(getStores().horta);
  const hortas = estado.hortas;
  const carregando = estado.carregando;
  const erro = estado.erro;

  useEffect(function carregarAoAbrir() {
    const estadoAtual = getStores().horta.getState();
    if (estadoAtual.hortas.length > 0) {
      return;
    }
    if (estadoAtual.carregando) {
      return;
    }
    if (estadoAtual.erro !== null) {
      return;
    }

    carregarHortas();
  }, []);

  function abrirHorta(horta) {
    if (horta.id === null || horta.id === undefined) {
      return;
    }

    selecionarHorta(horta.id);

    if (props.onAbrirHorta !== null && props.onAbrirHorta !== undefined) {
      props.onAbrirHorta();
    }
  }

  function renderHorta(info) {
    const horta = info.item;

    return <HortaCard horta={horta} onPress={abrirHorta} />;
  }

  function renderVazio() {
    if (carregando) {
      return (
        <View style={styles.estadoCentro}>
          <ActivityIndicator size="large" color={CORES.TEXTO} />
          <Text style={styles.textoEstado}>A carregar as hortas...</Text>
        </View>
      );
    }

    if (erro !== null) {
      return null;
    }

    return (
      <View style={styles.estadoCentro}>
        <Text style={styles.textoEstado}>Ainda não existem hortas registadas.</Text>
      </View>
    );
  }

  let textoAtualizar = 'Atualizar';
  if (carregando) {
    textoAtualizar = '...';
  }

  let blocoErro = null;
  if (erro !== null) {
    blocoErro = <ErroBox mensagem={erro} onRepetir={carregarHortas} />;
  }

  let estiloConteudoLista = styles.listaContent;
  if (hortas.length === 0) {
    estiloConteudoLista = styles.listaVaziaContent;
  }

  let aAtualizar = false;
  if (carregando && hortas.length > 0) {
    aAtualizar = true;
  }

  const acoesCabecalho = (
    <>
      <BotaoAcao titulo="+" onPress={props.onCriarHorta} />
      <BotaoAcao
        titulo={textoAtualizar}
        onPress={carregarHortas}
        desativado={carregando}
        estilo={styles.botaoSecundario}
      />
    </>
  );

  return (
    <View style={styles.container}>
      <CabecalhoEcra
        titulo="Hortas"
        onVoltar={props.onVoltar}
        acoes={acoesCabecalho}
        estilo={styles.header}
      />

      {blocoErro}

      <FlatList
        data={hortas}
        keyExtractor={chaveHorta}
        renderItem={renderHorta}
        contentContainerStyle={estiloConteudoLista}
        ListEmptyComponent={renderVazio}
        refreshControl={
          <RefreshControl
            refreshing={aAtualizar}
            onRefresh={carregarHortas}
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
});
