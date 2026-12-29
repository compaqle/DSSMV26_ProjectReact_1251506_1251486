import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  adicionarPlanta,
  limparFormularioPlanta,
  limparPesquisaEspecies,
  pesquisarEspecies,
  selecionarEspecie,
} from '../actions';
import { CabecalhoEcra, CampoTexto, ErroBox, EspecieCard } from '../components';
import { useStore } from '../flux';
import { getNomeEspecie, getStores } from '../stores';

const COR_FUNDO = '#000000';
const COR_TEXTO = '#FFFFFF';
const COR_VERDE = '#2E7D32';

function chaveEspecie(especie) {
  return String(especie.pid);
}

export function CriarPlantaScreen(props) {
  const especieState = useStore(getStores().especie);
  const plantaState = useStore(getStores().planta);
  const aCriar = plantaState.aCriar;
  const erroCriar = plantaState.erroCriar;

  const [nome, setNome] = useState('');
  const [termoPesquisa, setTermoPesquisa] = useState('');
  const [erroValidacao, setErroValidacao] = useState(null);
  const [pesquisaFeita, setPesquisaFeita] = useState(false);

  useEffect(function limparAoAbrir() {
    limparFormularioPlanta();
    limparPesquisaEspecies();
  }, []);

  function alterarNome(texto) {
    setNome(texto);
  }

  function alterarTermoPesquisa(texto) {
    setTermoPesquisa(texto);
    if (especieState.especieEscolhida !== null) {
      selecionarEspecie(null);
    }
  }

  function procurar() {
    const termoLimpo = termoPesquisa.trim();
    if (termoLimpo === '') {
      setErroValidacao('Escreve o nome da espécie para procurar.');
      return;
    }

    setErroValidacao(null);
    setPesquisaFeita(true);
    pesquisarEspecies(termoLimpo);
  }

  function escolherEspecie(especie) {
    selecionarEspecie(especie);
    setTermoPesquisa(getNomeEspecie(especie));
    setPesquisaFeita(false);
  }

  async function guardarPlanta() {
    const nomeLimpo = nome.trim();

    if (nomeLimpo === '') {
      setErroValidacao('Indica o nome da planta.');
      return;
    }

    if (especieState.especieEscolhida === null) {
      setErroValidacao('Procura a espécie e escolhe uma da lista.');
      return;
    }

    setErroValidacao(null);

    const escolhida = especieState.especieEscolhida;
    const sucesso = await adicionarPlanta({
      hortaId: props.horta.id,
      nome: nomeLimpo,
      especie: escolhida.nomeCientifico,
      pid: escolhida.pid,
    });

    if (sucesso) {
      props.onConcluir();
    }
  }

  function renderEspecie(info) {
    return <EspecieCard especie={info.item} onPress={escolherEspecie} />;
  }

  function renderVazio() {
    if (especieState.carregando) {
      return (
        <View style={styles.estadoCentro}>
          <ActivityIndicator size="large" color={COR_TEXTO} />
          <Text style={styles.textoEstado}>A pesquisar espécies...</Text>
        </View>
      );
    }

    if (especieState.erro !== null) {
      return null;
    }

    if (pesquisaFeita) {
      return (
        <Text style={styles.textoEstado}>
          Não encontrei espécies com esse nome. Experimenta o nome científico.
        </Text>
      );
    }

    return null;
  }

  let mensagemErro = null;
  if (erroValidacao !== null) {
    mensagemErro = erroValidacao;
  } else if (erroCriar !== null) {
    mensagemErro = erroCriar;
  } else if (especieState.erro !== null) {
    mensagemErro = especieState.erro;
  }

  let blocoErro = null;
  if (mensagemErro !== null) {
    blocoErro = <ErroBox mensagem={mensagemErro} />;
  }

  let conteudoBotaoProcurar = (
    <Text style={styles.textoBotaoProcurar}>Procurar</Text>
  );
  if (especieState.carregando) {
    conteudoBotaoProcurar = (
      <ActivityIndicator size="small" color={COR_TEXTO} />
    );
  }

  let conteudoBotao = (
    <Text style={styles.textoBotaoGuardar}>Guardar planta</Text>
  );
  if (aCriar) {
    conteudoBotao = <ActivityIndicator size="small" color={COR_TEXTO} />;
  }

  return (
    <KeyboardAvoidingView style={styles.container}>
      <FlatList
        data={especieState.especies}
        keyExtractor={chaveEspecie}
        renderItem={renderEspecie}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <View>
            <CabecalhoEcra
              titulo="Nova Planta"
              onVoltar={props.onCancelar}
              voltarDesativado={aCriar}
            />

            <Text style={styles.subtitulo}>
              A registar em: {props.horta.nome}
            </Text>

            {blocoErro}

            <CampoTexto
              label="Nome da planta *"
              valor={nome}
              onChangeText={alterarNome}
              placeholder="Ex.: Tomate Cherry"
              editable={!aCriar}
            />

            <CampoTexto
              label="Espécie *"
              valor={termoPesquisa}
              onChangeText={alterarTermoPesquisa}
              placeholder="Ex.: tomate ou Solanum lycopersicum"
              editable={!aCriar}
            />

            <Pressable
              onPress={procurar}
              disabled={aCriar || especieState.carregando}
              accessibilityRole="button"
              style={styles.botaoProcurar}>
              {conteudoBotaoProcurar}
            </Pressable>
          </View>
        }
        ListEmptyComponent={renderVazio}
        ListFooterComponent={
          <Pressable
            onPress={guardarPlanta}
            disabled={aCriar}
            accessibilityRole="button"
            style={styles.botaoGuardar}>
            {conteudoBotao}
          </Pressable>
        }
      />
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
  subtitulo: {
    color: COR_TEXTO,
    fontSize: 14,
    marginBottom: 16,
  },
  botaoProcurar: {
    backgroundColor: COR_VERDE,
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  textoBotaoProcurar: {
    color: COR_TEXTO,
    fontSize: 15,
    fontWeight: '600',
  },
  estadoCentro: {
    alignItems: 'center',
    padding: 16,
  },
  textoEstado: {
    color: COR_TEXTO,
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
  },
  botaoGuardar: {
    backgroundColor: COR_VERDE,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
  },
  textoBotaoGuardar: {
    color: COR_TEXTO,
    fontSize: 16,
    fontWeight: '600',
  },
});
