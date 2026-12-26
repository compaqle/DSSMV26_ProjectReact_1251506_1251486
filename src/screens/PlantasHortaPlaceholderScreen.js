import React, { useEffect } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { carregarPlantas, selecionarPlanta } from '../actions';
import { BotaoAcao, CabecalhoEcra, ErroBox, PlantaCard } from '../components';
import { useStore } from '../flux';
import { getPlantasDaHorta, getStores } from '../stores';

function chavePlanta(planta) {
  return String(planta.id);
}

const COR_FUNDO = '#000000';
const COR_TEXTO = '#FFFFFF';
const COR_VERDE = '#2E7D32';

export function PlantasHortaPlaceholderScreen(props) {
  const plantaState = useStore(getStores().planta);
  const plantas = getPlantasDaHorta(plantaState, props.horta.id);
  const { carregando, erro } = plantaState;

  useEffect(
    function carregarAoAbrir() {
      const estadoPlanta = getStores().planta.getState();
      const plantasDaHorta = getPlantasDaHorta(estadoPlanta, props.horta.id);
      if (plantasDaHorta.length > 0) {
        return;
      }
      if (estadoPlanta.carregando) {
        return;
      }
      if (estadoPlanta.erro !== null) {
        return;
      }

      carregarPlantas(props.horta.id);
    },
    [],
  );

  function fecharHorta() {
    if (props.onVoltar !== null && props.onVoltar !== undefined) {
      props.onVoltar();
    }
  }

  function abrirCriarPlanta() {
    if (props.onCriarPlanta !== null && props.onCriarPlanta !== undefined) {
      props.onCriarPlanta();
    }
  }

  function recarregarPlantas() {
    carregarPlantas(props.horta.id);
  }

  function abrirPlanta(planta) {
    if (planta.id === null || planta.id === undefined) {
      return;
    }

    selecionarPlanta(planta.id);

    if (typeof props.onAbrirPlanta === 'function') {
      props.onAbrirPlanta();
    }
  }

  function renderPlanta(info) {
    return <PlantaCard planta={info.item} onPress={abrirPlanta} />;
  }

  function renderVazio() {
    if (carregando) {
      return (
        <View style={styles.estadoCentro}>
          <ActivityIndicator size="large" color={COR_TEXTO} />
          <Text style={styles.textoEstado}>A carregar as plantas...</Text>
        </View>
      );
    }

    if (erro !== null) {
      return null;
    }

    return (
      <View style={styles.estadoCentro}>
        <Text style={styles.textoEstado}>
          Ainda não existem plantas nesta horta.
        </Text>
      </View>
    );
  }

  let blocoLocalizacao = null;
  if (typeof props.horta.localizacao === 'string' && props.horta.localizacao !== '') {
    blocoLocalizacao = (
      <Text style={styles.detalhe}>Localização: {props.horta.localizacao}</Text>
    );
  }

  let blocoCoordenadas = null;
  if (typeof props.horta.latitude === 'number' && typeof props.horta.longitude === 'number') {
    blocoCoordenadas = (
      <Text style={styles.detalhe}>
        Coordenadas: {props.horta.latitude.toFixed(4)}, {props.horta.longitude.toFixed(4)}
      </Text>
    );
  }

  let blocoErro = null;
  if (erro !== null) {
    blocoErro = <ErroBox mensagem={erro} onRepetir={recarregarPlantas} />;
  }

  let estiloConteudoLista = styles.listaContent;
  if (plantas.length === 0) {
    estiloConteudoLista = styles.listaVaziaContent;
  }

  let aAtualizar = false;
  if (carregando && plantas.length > 0) {
    aAtualizar = true;
  }

  const acoesCabecalho = (
    <BotaoAcao titulo="+ Nova planta" onPress={abrirCriarPlanta} />
  );

  return (
    <View style={styles.container}>
      <CabecalhoEcra
        titulo="Plantas da Horta"
        onVoltar={fecharHorta}
        acoes={acoesCabecalho}
      />

      {blocoErro}

      <View style={styles.cartao}>
        <Text style={styles.nome}>{props.horta.nome}</Text>
        {blocoLocalizacao}
        {blocoCoordenadas}
      </View>

      <FlatList
        data={plantas}
        keyExtractor={chavePlanta}
        renderItem={renderPlanta}
        contentContainerStyle={estiloConteudoLista}
        ListEmptyComponent={renderVazio}
        refreshControl={
          <RefreshControl
            refreshing={aAtualizar}
            onRefresh={recarregarPlantas}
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
    padding: 16,
    backgroundColor: COR_FUNDO,
  },
  cartao: {
    backgroundColor: COR_VERDE,
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  nome: {
    color: COR_TEXTO,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  detalhe: {
    color: COR_TEXTO,
    fontSize: 14,
    marginTop: 4,
  },
  listaContent: {
    paddingBottom: 24,
  },
  listaVaziaContent: {
    flexGrow: 1,
    justifyContent: 'center',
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
