import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { carregarHortas, carregarTodasPlantas } from '../actions';
import { BotaoAcao, ErroBox } from '../components';
import { useStore } from '../flux';
import { getStores, getTotalHortas, getTotalPlantas } from '../stores';
import { CORES } from '../theme';

function formatarContagem(total, carregando, erro) {
  if (carregando && total === 0) {
    return '...';
  }
  if (erro !== null && total === 0) {
    return '-';
  }
  return String(total);
}

export function MenuScreen(props) {
  const hortaState = useStore(getStores().horta);
  const plantaState = useStore(getStores().planta);

  const totalHortas = getTotalHortas(hortaState);
  const totalPlantas = getTotalPlantas(plantaState);

  useEffect(function carregarTotaisAoAbrir() {
    const estadoHorta = getStores().horta.getState();
    if (
      estadoHorta.hortas.length === 0 &&
      !estadoHorta.carregando &&
      estadoHorta.erro === null
    ) {
      carregarHortas();
    }

    const estadoPlanta = getStores().planta.getState();
    if (
      estadoPlanta.plantas.length === 0 &&
      !estadoPlanta.carregando &&
      estadoPlanta.erro === null
    ) {
      carregarTodasPlantas();
    }
  }, []);

  function recarregarTotais() {
    if (hortaState.erro !== null) {
      carregarHortas();
    }
    if (plantaState.erro !== null) {
      carregarTodasPlantas();
    }
  }

  const textoHortas = formatarContagem(
    totalHortas,
    hortaState.carregando,
    hortaState.erro,
  );
  const textoPlantas = formatarContagem(
    totalPlantas,
    plantaState.carregando,
    plantaState.erro,
  );

  let mensagemErro = null;
  if (hortaState.erro !== null) {
    mensagemErro = hortaState.erro;
  } else if (plantaState.erro !== null) {
    mensagemErro = plantaState.erro;
  }

  let blocoErro = null;
  if (mensagemErro !== null) {
    blocoErro = (
      <View style={styles.erroWrapper}>
        <ErroBox mensagem={mensagemErro} onRepetir={recarregarTotais} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>PlantKeep</Text>

      <View style={styles.resumo}>
        <Text style={styles.textoResumo}>Número de Hortas: {textoHortas}</Text>
        <Text style={styles.textoResumo}>
          Número de Plantas: {textoPlantas}
        </Text>
      </View>

      {blocoErro}

      <View style={styles.botoes}>
        <BotaoAcao titulo="Ver hortas" onPress={props.onAbrirHortas} />
        <BotaoAcao
          titulo="Ver avisos meteorológicos"
          onPress={props.onAbrirAvisos}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    backgroundColor: CORES.FUNDO,
  },
  titulo: {
    color: CORES.TEXTO,
    fontSize: 30,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 20,
  },
  resumo: {
    alignItems: 'center',
    marginBottom: 28,
    gap: 8,
  },
  textoResumo: {
    color: CORES.TEXTO_SECUNDARIO,
    backgroundColor: CORES.CARTAO,
    borderWidth: 1,
    borderColor: CORES.BORDA,
    fontSize: 15,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  erroWrapper: {
    alignSelf: 'stretch',
    marginBottom: 12,
  },
  botoes: {
    alignSelf: 'stretch',
    gap: 12,
  },
});
