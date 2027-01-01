import React, { useEffect } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { carregarDetalheEspecie, removerPlanta } from '../actions';
import {
  BotaoAcao,
  CabecalhoEcra,
  CuidadosEspecieCard,
  ErroBox,
} from '../components';
import { useStore } from '../flux';
import { getCuidadosPorPid, getStores } from '../stores';

const COR_FUNDO = '#000000';
const COR_TEXTO = '#FFFFFF';
const COR_VERDE = '#2E7D32';
const COR_PERIGO = '#B71C1C';

function formatarUltimaRega(ultimaRega) {
  if (typeof ultimaRega !== 'number' || ultimaRega <= 0) {
    return 'Ainda não registada.';
  }

  const data = new Date(ultimaRega);
  return data.toLocaleString('pt-PT');
}

export function DetalhePlantaScreen(props) {
  const especieState = useStore(getStores().especie);
  const plantaState = useStore(getStores().planta);

  const planta = props.planta;
  const pid = planta.pid;
  const cuidados = getCuidadosPorPid(especieState, pid);
  const carregandoDetalhe = especieState.carregandoDetalhe;
  const erroDetalhe = especieState.erroDetalhe;
  const aRemover = plantaState.aRemover;
  const erroRemover = plantaState.erroRemover;

  useEffect(
    function carregarAoAbrir() {
      if (typeof pid !== 'string' || pid.trim() === '') {
        return;
      }

      const estadoEspecie = getStores().especie.getState();
      const cuidadosGuardados = getCuidadosPorPid(estadoEspecie, pid);
      if (cuidadosGuardados !== null) {
        return;
      }
      if (estadoEspecie.carregandoDetalhe) {
        return;
      }

      carregarDetalheEspecie(pid);
    },
    [pid],
  );

  function recarregarDetalhe() {
    if (typeof pid === 'string' && pid.trim() !== '') {
      carregarDetalheEspecie(pid);
    }
  }

  async function executarRemocao() {
    const sucesso = await removerPlanta(planta.id);
    if (sucesso && typeof props.onApagada === 'function') {
      props.onApagada();
    }
  }

  function pedirConfirmacaoApagar() {
    Alert.alert(
      'Apagar planta',
      `Tens a certeza que queres apagar "${planta.nome}"?`,
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Apagar',
          style: 'destructive',
          onPress: executarRemocao,
        },
      ],
    );
  }

  let blocoErroRemover = null;
  if (erroRemover !== null) {
    blocoErroRemover = <ErroBox mensagem={erroRemover} />;
  }

  let blocoCuidados = null;
  if (typeof pid !== 'string' || pid.trim() === '') {
    blocoCuidados = (
      <Text style={styles.textoEstado}>
        Esta planta não tem espécie associada no OpenPlantbook.
      </Text>
    );
  } else if (carregandoDetalhe && cuidados === null) {
    blocoCuidados = (
      <View style={styles.estadoCentro}>
        <ActivityIndicator size="large" color={COR_TEXTO} />
        <Text style={styles.textoEstado}>
          A carregar os detalhes da espécie...
        </Text>
      </View>
    );
  } else if (erroDetalhe !== null && cuidados === null) {
    blocoCuidados = (
      <ErroBox mensagem={erroDetalhe} onRepetir={recarregarDetalhe} />
    );
  } else if (cuidados !== null) {
    blocoCuidados = <CuidadosEspecieCard cuidados={cuidados} />;
  } else {
    blocoCuidados = (
      <Text style={styles.textoEstado}>
        Não existem detalhes de cuidados disponíveis para esta espécie.
      </Text>
    );
  }

  const textoUltimaRega = formatarUltimaRega(planta.ultimaRega);

  return (
    <View style={styles.container}>
      <CabecalhoEcra
        titulo="Detalhe da Planta"
        onVoltar={props.onVoltar}
        voltarDesativado={aRemover}
      />

      <ScrollView contentContainerStyle={styles.conteudo}>
        {blocoErroRemover}

        <View style={styles.cartaoResumo}>
          <Text style={styles.nome}>{planta.nome}</Text>
          <Text style={styles.detalhe}>Espécie: {planta.especie}</Text>
          <Text style={styles.detalhe}>Última rega: {textoUltimaRega}</Text>
        </View>

        <Text style={styles.tituloSecao}>Cuidados da espécie</Text>
        {blocoCuidados}

        <BotaoAcao
          titulo="Diário da Planta"
          onPress={props.onAbrirDiario}
          desativado={aRemover}
          estilo={styles.botaoDiario}
        />

        <BotaoAcao
          titulo="Apagar planta"
          onPress={pedirConfirmacaoApagar}
          carregando={aRemover}
          desativado={aRemover}
          estilo={styles.botaoApagar}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: COR_FUNDO,
  },
  conteudo: {
    paddingBottom: 24,
  },
  cartaoResumo: {
    backgroundColor: COR_VERDE,
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  nome: {
    color: COR_TEXTO,
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 6,
  },
  detalhe: {
    color: COR_TEXTO,
    fontSize: 14,
    marginTop: 4,
  },
  tituloSecao: {
    color: COR_TEXTO,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 10,
  },
  estadoCentro: {
    alignItems: 'center',
    padding: 16,
  },
  textoEstado: {
    color: COR_TEXTO,
    fontSize: 14,
    marginBottom: 16,
  },
  botaoDiario: {
    backgroundColor: COR_VERDE,
    marginTop: 12,
  },
  botaoApagar: {
    backgroundColor: COR_PERIGO,
    marginTop: 8,
  },
});
