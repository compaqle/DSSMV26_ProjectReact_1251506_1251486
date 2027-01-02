import React, { useEffect, useState } from 'react';
import {
  Alert,
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {
  adicionarRegistoDiario,
  capturarFotoDiario,
  limparErroRegisto,
  registarRegaPlanta,
  removerRegistoDiario,
} from '../actions';
import {
  BotaoAcao,
  CabecalhoEcra,
  ErroBox,
  RegistoDiarioCard,
} from '../components';
import { useStore } from '../flux';
import { getDiarioOrdenado, getStores } from '../stores';
import { CORES } from '../theme';

function chaveRegisto(registo) {
  if (registo.id !== null && registo.id !== undefined) {
    return String(registo.id);
  }

  return `${registo.dataHora}-${registo.texto}`;
}

function formatarUltimaRega(ultimaRega) {
  if (typeof ultimaRega !== 'number' || ultimaRega <= 0) {
    return 'Ainda não registada.';
  }

  const data = new Date(ultimaRega);
  return data.toLocaleString('pt-PT');
}

export function DiarioPlantaScreen(props) {
  const plantaState = useStore(getStores().planta);
  const planta = props.planta;

  const [texto, setTexto] = useState('');
  const [fotoBase64, setFotoBase64] = useState('');
  const [erroValidacao, setErroValidacao] = useState(null);

  const aAtualizarDiario = plantaState.aAtualizarDiario;
  const erroRegisto = plantaState.erroRegisto;

  useEffect(function limparAoAbrir() {
    limparErroRegisto();
  }, []);

  function aoAlterarTexto(novoTexto) {
    setTexto(novoTexto);
    if (erroValidacao !== null) {
      setErroValidacao(null);
    }
  }

  async function abrirCamera() {
    setErroValidacao(null);
    const fotoCapturada = await capturarFotoDiario();
    if (fotoCapturada) {
      setFotoBase64(fotoCapturada);
    }
  }

  function removerFotoPreview() {
    setFotoBase64('');
  }

  async function registarRega() {
    setErroValidacao(null);
    await registarRegaPlanta(planta);
  }

  async function guardarRegisto() {
    if (texto.trim() === '' && fotoBase64 === '') {
      setErroValidacao('Escreve uma nota ou tira uma fotografia para guardar.');
      return;
    }

    setErroValidacao(null);
    const sucesso = await adicionarRegistoDiario(planta, texto, fotoBase64);
    if (sucesso) {
      setTexto('');
      setFotoBase64('');
    }
  }

  function pedirConfirmacaoApagar(registo) {
    const mensagem = 'Tens a certeza que queres apagar este registo do diário?';
    if (Platform.OS === 'web') {
      if (
        typeof globalThis.confirm === 'function' &&
        globalThis.confirm(mensagem)
      ) {
        removerRegistoDiario(planta, registo);
      }
      return;
    }

    Alert.alert('Apagar registo', mensagem, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Apagar',
        style: 'destructive',
        onPress: function confirmarApagar() {
          removerRegistoDiario(planta, registo);
        },
      },
    ]);
  }

  const registos = getDiarioOrdenado(planta);

  let blocoErro = null;
  if (erroValidacao !== null) {
    blocoErro = <ErroBox mensagem={erroValidacao} />;
  } else if (erroRegisto !== null) {
    blocoErro = <ErroBox mensagem={erroRegisto} />;
  }

  let blocoPreview = null;
  if (fotoBase64 !== '') {
    blocoPreview = (
      <View style={styles.previewContainer}>
        <Image
          source={{ uri: `data:image/jpeg;base64,${fotoBase64}` }}
          style={styles.previewImagem}
          resizeMode="cover"
        />
        <BotaoAcao
          titulo="Remover foto"
          onPress={removerFotoPreview}
          desativado={aAtualizarDiario}
          estilo={styles.botaoRemoverFoto}
        />
      </View>
    );
  }

  let blocoLista = null;
  if (registos.length === 0) {
    blocoLista = (
      <Text style={styles.textoVazio}>
        Ainda não existem registos no diário desta planta.
      </Text>
    );
  } else {
    blocoLista = registos.map(function renderizarRegisto(registo) {
      return (
        <RegistoDiarioCard
          key={chaveRegisto(registo)}
          registo={registo}
          desativado={aAtualizarDiario}
          onApagar={function aoApagar() {
            pedirConfirmacaoApagar(registo);
          }}
        />
      );
    });
  }

  return (
    <View style={styles.container}>
      <CabecalhoEcra
        titulo={`Diário: ${planta.nome}`}
        onVoltar={props.onVoltar}
        voltarDesativado={aAtualizarDiario}
      />

      <ScrollView
        contentContainerStyle={styles.conteudo}
        keyboardShouldPersistTaps="handled">
        {blocoErro}

        <View style={styles.cartaoRega}>
          <Text style={styles.label}>Rega da planta</Text>
          <Text style={styles.textoUltimaRega}>
            Última rega: {formatarUltimaRega(planta.ultimaRega)}
          </Text>
          <BotaoAcao
            titulo="Registar rega"
            onPress={registarRega}
            carregando={aAtualizarDiario}
            desativado={aAtualizarDiario}
            estilo={styles.botaoRegar}
          />
        </View>

        <View style={styles.cartaoFormulario}>
          <Text style={styles.label}>
            Novo registo (associado ao dia de hoje)
          </Text>
          <TextInput
            value={texto}
            onChangeText={aoAlterarTexto}
            placeholder="Escreve o estado da planta, notas de crescimento..."
            placeholderTextColor={CORES.PLACEHOLDER}
            multiline={true}
            numberOfLines={4}
            textAlignVertical="top"
            editable={!aAtualizarDiario}
            style={styles.campoTexto}
          />

          {blocoPreview}

          <BotaoAcao
            titulo="Abrir câmara"
            onPress={abrirCamera}
            desativado={aAtualizarDiario}
            estilo={styles.botaoCamera}
          />

          <BotaoAcao
            titulo="Guardar registo"
            onPress={guardarRegisto}
            carregando={aAtualizarDiario}
            desativado={aAtualizarDiario}
            estilo={styles.botaoGuardar}
          />
        </View>

        <Text style={styles.tituloSecao}>Histórico do diário</Text>
        {blocoLista}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: CORES.FUNDO,
  },
  conteudo: {
    paddingBottom: 24,
  },
  cartaoRega: {
    backgroundColor: CORES.CARTAO,
    borderColor: CORES.BORDA,
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
  },
  textoUltimaRega: {
    color: CORES.TEXTO_SECUNDARIO,
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 12,
  },
  botaoRegar: {
    backgroundColor: CORES.AZUL,
  },
  cartaoFormulario: {
    backgroundColor: CORES.CARTAO,
    borderColor: CORES.BORDA,
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    marginBottom: 20,
  },
  label: {
    color: CORES.TEXTO,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  campoTexto: {
    backgroundColor: CORES.CAMPO,
    borderWidth: 1,
    borderColor: CORES.BORDA_CAMPO,
    color: CORES.TEXTO,
    fontSize: 15,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 10,
    minHeight: 96,
    marginBottom: 12,
  },
  previewContainer: {
    marginBottom: 12,
  },
  previewImagem: {
    width: '100%',
    height: 180,
    borderRadius: 10,
    marginBottom: 8,
  },
  botaoRemoverFoto: {
    backgroundColor: CORES.PERIGO_FUNDO,
    borderWidth: 1,
    borderColor: CORES.PERIGO_BORDA,
  },
  botaoCamera: {
    backgroundColor: CORES.BOTAO_SECUNDARIO,
    borderWidth: 1,
    borderColor: CORES.BORDA_CAMPO,
    marginBottom: 10,
  },
  botaoGuardar: {
    backgroundColor: CORES.VERDE,
  },
  tituloSecao: {
    color: CORES.TEXTO,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 10,
  },
  textoVazio: {
    color: CORES.TEXTO_SECUNDARIO,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 4,
  },
});
