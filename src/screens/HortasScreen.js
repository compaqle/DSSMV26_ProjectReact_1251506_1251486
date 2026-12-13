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
import { BotaoAcao, BotaoVoltar, ErroBox, HortaCard } from '../components';
import { useStore } from '../flux';
import { getStores } from '../stores';

function chaveHorta(horta) {
  return String(horta.id);
}

const COR_FUNDO = '#000000';
const COR_TEXTO = '#FFFFFF';

export function HortasScreen(props) {
  const { hortas, carregando, erro } = useStore(getStores().horta);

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
          <ActivityIndicator size="large" color={COR_TEXTO} />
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

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerTitulo}>
          <BotaoVoltar onPress={props.onVoltar} desativado={false} />
          <Text style={[styles.titulo, styles.tituloComVoltar]}>
            As minhas hortas
          </Text>
        </View>

        <View style={styles.headerActions}>
          <BotaoAcao titulo="+ Nova" onPress={props.onCriarHorta} desativado={false} />
          <BotaoAcao
            titulo={textoAtualizar}
            onPress={carregarHortas}
            desativado={carregando}
          />
        </View>
      </View>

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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
  },
  headerTitulo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tituloComVoltar: {
    marginLeft: 12,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  titulo: {
    color: COR_TEXTO,
    fontSize: 22,
    fontWeight: '700',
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
