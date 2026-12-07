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
import { BotaoAcao, ErroBox, HortaCard } from '../components';
import { useStore } from '../flux';
import { HortaStore } from '../stores';

function chaveHorta(horta) {
  return String(horta.id);
}

export function HortasScreen({ onCriarHorta }) {
  const { hortas, carregando, erro } = useStore(HortaStore);

  useEffect(function carregarAoAbrir() {
    const estadoAtual = HortaStore.getState();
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
  }

  function renderHorta(info) {
    const horta = info.item;

    return <HortaCard horta={horta} onPress={abrirHorta} />;
  }

  function renderVazio() {
    if (carregando) {
      return (
        <View style={styles.estadoCentro}>
          <ActivityIndicator size="large" />
          <Text>A carregar as hortas...</Text>
        </View>
      );
    }

    if (erro !== null) {
      return null;
    }

    return (
      <View style={styles.estadoCentro}>
        <Text>Ainda não existem hortas registadas.</Text>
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
        <View>
          <Text>PlantKeep</Text>
          <Text>As minhas hortas</Text>
        </View>

        <View style={styles.headerActions}>
          <BotaoAcao titulo="+ Nova" onPress={onCriarHorta} desativado={false} />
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
          <RefreshControl refreshing={aAtualizar} onRefresh={carregarHortas} />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  headerActions: {
    flexDirection: 'row',
  },
  listaContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  listaVaziaContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 16,
  },
  estadoCentro: {
    alignItems: 'center',
  },
});
