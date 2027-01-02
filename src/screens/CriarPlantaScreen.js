import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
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
import {
  BotaoAcao,
  CabecalhoEcra,
  CampoTexto,
  ErroBox,
  EspecieCard,
} from '../components';
import { useStore } from '../flux';
import { getNomeEspecie, getStores } from '../stores';
import { CORES } from '../theme';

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
    return (
      <EspecieCard
        especie={info.item}
        nome={getNomeEspecie(info.item)}
        onPress={escolherEspecie}
      />
    );
  }

  function renderVazio() {
    if (especieState.carregando) {
      return (
        <View style={styles.estadoCentro}>
          <ActivityIndicator size="large" color={CORES.TEXTO} />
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
              onChangeText={setNome}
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

            <BotaoAcao
              titulo="Procurar"
              onPress={procurar}
              desativado={aCriar}
              carregando={especieState.carregando}
              estilo={styles.botaoProcurar}
            />
          </View>
        }
        ListEmptyComponent={renderVazio}
        ListFooterComponent={
          <BotaoAcao
            titulo="Guardar planta"
            onPress={guardarPlanta}
            carregando={aCriar}
            estilo={styles.botaoGuardar}
          />
        }
      />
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
  subtitulo: {
    color: CORES.TEXTO_SECUNDARIO,
    fontSize: 14,
    marginBottom: 16,
  },
  botaoProcurar: {
    alignSelf: 'flex-start',
    backgroundColor: CORES.BOTAO_SECUNDARIO,
    borderWidth: 1,
    borderColor: CORES.BORDA_CAMPO,
    marginBottom: 12,
  },
  estadoCentro: {
    alignItems: 'center',
    padding: 16,
  },
  textoEstado: {
    color: CORES.TEXTO_SECUNDARIO,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 8,
    textAlign: 'center',
  },
  botaoGuardar: {
    paddingVertical: 14,
    marginTop: 16,
  },
});
