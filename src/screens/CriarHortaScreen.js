import React, { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { adicionarHorta, detetarLocalizacao } from '../actions';
import { BotaoAcao, BotaoVoltar, CampoTexto, ErroBox } from '../components';
import { useStore } from '../flux';
import { HortaStore } from '../stores';

const COR_FUNDO = '#000000';
const COR_TEXTO = '#FFFFFF';
const COR_VERDE = '#2E7D32';

function parseCoordenada(valor) {
  const limpo = valor.trim().replace(',', '.');

  if (limpo === '') {
    return { vazio: true, valido: true, numero: null };
  }

  const numero = Number(limpo);
  if (!Number.isFinite(numero)) {
    return { vazio: false, valido: false, numero: null };
  }

  return { vazio: false, valido: true, numero };
}

function formatarCoordenada(numero) {
  return numero.toFixed(6).replace('.', ',');
}

export function CriarHortaScreen({ onCancelar, onConcluir }) {
  const { aCriar, erroCriar, aDetetarLocalizacao, erroLocalizacao } =
    useStore(HortaStore);

  const [nome, setNome] = useState('');
  const [localizacao, setLocalizacao] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [erroValidacao, setErroValidacao] = useState(null);

  async function guardarHorta() {
    const nomeLimpo = nome.trim();

    if (nomeLimpo === '') {
      setErroValidacao('Indica o nome da horta.');
      return;
    }

    const latParsed = parseCoordenada(latitude);
    const lonParsed = parseCoordenada(longitude);

    if (
      latParsed.vazio ||
      !latParsed.valido ||
      latParsed.numero < -90 ||
      latParsed.numero > 90
    ) {
      setErroValidacao('Indica uma latitude válida (entre -90 e 90).');
      return;
    }

    if (
      lonParsed.vazio ||
      !lonParsed.valido ||
      lonParsed.numero < -180 ||
      lonParsed.numero > 180
    ) {
      setErroValidacao('Indica uma longitude válida (entre -180 e 180).');
      return;
    }

    setErroValidacao(null);

    const sucesso = await adicionarHorta({
      nome: nomeLimpo,
      localizacao: localizacao.trim(),
      latitude: latParsed.numero,
      longitude: lonParsed.numero,
    });

    if (sucesso) {
      onConcluir();
    }
  }

  function alterarNome(texto) {
    setNome(texto);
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

  function alterarLocalizacao(texto) {
    setLocalizacao(texto);
  }

  function alterarLatitude(texto) {
    setLatitude(texto);
  }

  function alterarLongitude(texto) {
    setLongitude(texto);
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

  let conteudoBotao = <Text style={styles.textoBotaoGuardar}>Guardar horta</Text>;
  if (aCriar) {
    conteudoBotao = <ActivityIndicator size="small" color={COR_TEXTO} />;
  }

  let conteudoBotaoLocalizacao = (
    <BotaoAcao
      titulo="Detetar localização"
      onPress={detetar}
      desativado={aCriar}
    />
  );
  if (aDetetarLocalizacao) {
    conteudoBotaoLocalizacao = <ActivityIndicator size="small" color={COR_TEXTO} />;
  }

  let comportamentoTeclado;
  if (Platform.OS === 'ios') {
    comportamentoTeclado = 'padding';
  }

  return (
    <KeyboardAvoidingView style={styles.container} behavior={comportamentoTeclado}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <BotaoVoltar onPress={onCancelar} desativado={aCriar} />
          <Text style={styles.titulo}>Nova Horta</Text>
        </View>

        {blocoErro}

        <CampoTexto
          label="Nome da horta *"
          valor={nome}
          onChangeText={alterarNome}
          placeholder="Ex.: Horta da Varanda"
          editable={!aCriar}
        />

        <CampoTexto
          label="Localização (opcional)"
          valor={localizacao}
          onChangeText={alterarLocalizacao}
          placeholder="Ex.: Porto"
          editable={!aCriar}
        />

        <View style={styles.botaoLocalizacao}>
          {conteudoBotaoLocalizacao}
        </View>

        <View style={styles.coordenadasRow}>
          <View style={styles.coordenadaCol}>
            <CampoTexto
              label="Latitude *"
              valor={latitude}
              onChangeText={alterarLatitude}
              placeholder="Ex.: 41.1579"
              keyboardType="numeric"
              editable={!aCriar}
            />
          </View>

          <View style={styles.coordenadaCol}>
            <CampoTexto
              label="Longitude *"
              valor={longitude}
              onChangeText={alterarLongitude}
              placeholder="Ex.: -8.6291"
              keyboardType="numeric"
              editable={!aCriar}
            />
          </View>
        </View>

        <Pressable
          onPress={guardarHorta}
          disabled={aCriar || aDetetarLocalizacao}
          accessibilityRole="button"
          style={styles.botaoGuardar}>
          {conteudoBotao}
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COR_FUNDO,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  titulo: {
    color: COR_TEXTO,
    fontSize: 20,
    fontWeight: '700',
    marginLeft: 12,
  },
  coordenadasRow: {
    flexDirection: 'row',
    gap: 12,
  },
  botaoLocalizacao: {
    marginBottom: 16,
  },
  coordenadaCol: {
    flex: 1,
  },
  botaoGuardar: {
    backgroundColor: COR_VERDE,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  textoBotaoGuardar: {
    color: COR_TEXTO,
    fontSize: 16,
    fontWeight: '600',
  },
});
