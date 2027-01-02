import React, { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import {
  adicionarHorta,
  detetarLocalizacao,
  limparFormularioHorta,
} from '../actions';
import { BotaoAcao, CabecalhoEcra, CampoTexto, ErroBox } from '../components';
import { useStore } from '../flux';
import { getStores } from '../stores';
import { CORES } from '../theme';

function lerCoordenadaNoIntervalo(valor, minimo, maximo) {
  const limpo = valor.trim().replace(',', '.');
  if (limpo === '') {
    return null;
  }

  const numero = Number(limpo);
  if (!Number.isFinite(numero) || numero < minimo || numero > maximo) {
    return null;
  }

  return numero;
}

function formatarCoordenada(numero) {
  return numero.toFixed(6).replace('.', ',');
}

export function CriarHortaScreen(props) {
  const estado = useStore(getStores().horta);
  const aCriar = estado.aCriar;
  const erroCriar = estado.erroCriar;
  const aDetetarLocalizacao = estado.aDetetarLocalizacao;
  const erroLocalizacao = estado.erroLocalizacao;

  const [nome, setNome] = useState('');
  const [localizacao, setLocalizacao] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [erroValidacao, setErroValidacao] = useState(null);

  useEffect(function limparAoAbrir() {
    limparFormularioHorta();
  }, []);

  async function guardarHorta() {
    const nomeLimpo = nome.trim();

    if (nomeLimpo === '') {
      setErroValidacao('Indica o nome da horta.');
      return;
    }

    const latNumero = lerCoordenadaNoIntervalo(latitude, -90, 90);
    if (latNumero === null) {
      setErroValidacao('Indica uma latitude válida (entre -90 e 90).');
      return;
    }

    const lonNumero = lerCoordenadaNoIntervalo(longitude, -180, 180);
    if (lonNumero === null) {
      setErroValidacao('Indica uma longitude válida (entre -180 e 180).');
      return;
    }

    setErroValidacao(null);

    const sucesso = await adicionarHorta({
      nome: nomeLimpo,
      localizacao: localizacao.trim(),
      latitude: latNumero,
      longitude: lonNumero,
    });

    if (sucesso) {
      props.onConcluir();
    }
  }

  async function detetar() {
    setErroValidacao(null);

    const coordenadas = await detetarLocalizacao();

    if (coordenadas === null) {
      return;
    }

    setLatitude(formatarCoordenada(coordenadas.latitude));
    setLongitude(formatarCoordenada(coordenadas.longitude));
  }

  let mensagemErro = null;
  if (erroValidacao !== null) {
    mensagemErro = erroValidacao;
  } else if (erroLocalizacao !== null) {
    mensagemErro = erroLocalizacao;
  } else if (erroCriar !== null) {
    mensagemErro = erroCriar;
  }

  let blocoErro = null;
  if (mensagemErro !== null) {
    blocoErro = <ErroBox mensagem={mensagemErro} />;
  }

  return (
    <KeyboardAvoidingView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled">
        <CabecalhoEcra
          titulo="Nova Horta"
          onVoltar={props.onCancelar}
          voltarDesativado={aCriar}
        />

        {blocoErro}

        <CampoTexto
          label="Nome da horta *"
          valor={nome}
          onChangeText={setNome}
          placeholder="Ex.: Horta da Varanda"
          editable={!aCriar}
        />

        <CampoTexto
          label="Localização (opcional)"
          valor={localizacao}
          onChangeText={setLocalizacao}
          placeholder="Ex.: Porto"
          editable={!aCriar}
        />

        <View style={styles.botaoLocalizacao}>
          <BotaoAcao
            titulo="Detetar localização"
            onPress={detetar}
            desativado={aCriar}
            carregando={aDetetarLocalizacao}
            estilo={styles.botaoSecundario}
          />
        </View>

        <View style={styles.coordenadasRow}>
          <View style={styles.coordenadaCol}>
            <CampoTexto
              label="Latitude *"
              valor={latitude}
              onChangeText={setLatitude}
              placeholder="Ex.: 41.1579"
              keyboardType="numeric"
              editable={!aCriar}
            />
          </View>

          <View style={styles.coordenadaCol}>
            <CampoTexto
              label="Longitude *"
              valor={longitude}
              onChangeText={setLongitude}
              placeholder="Ex.: -8.6291"
              keyboardType="numeric"
              editable={!aCriar}
            />
          </View>
        </View>

        <BotaoAcao
          titulo="Guardar horta"
          onPress={guardarHorta}
          desativado={aDetetarLocalizacao}
          carregando={aCriar}
          estilo={styles.botaoGuardar}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: CORES.FUNDO,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  coordenadasRow: {
    flexDirection: 'row',
    gap: 12,
  },
  botaoLocalizacao: {
    marginBottom: 16,
  },
  botaoSecundario: {
    backgroundColor: CORES.BOTAO_SECUNDARIO,
    borderWidth: 1,
    borderColor: CORES.BORDA_CAMPO,
  },
  coordenadaCol: {
    flex: 1,
  },
  botaoGuardar: {
    paddingVertical: 14,
    marginTop: 8,
  },
});
