import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CORES } from '../theme';
import { BotaoAcao } from './BotaoAcao';

export function ErroBox(props) {
  let botaoRepetir = null;
  if (props.onRepetir !== null && props.onRepetir !== undefined) {
    botaoRepetir = (
      <BotaoAcao
        titulo="Tentar novamente"
        onPress={props.onRepetir}
        estilo={styles.botao}
      />
    );
  }

  return (
    <View style={styles.caixa}>
      <Text style={styles.mensagem}>{props.mensagem}</Text>
      {botaoRepetir}
    </View>
  );
}

const styles = StyleSheet.create({
  caixa: {
    backgroundColor: CORES.ERRO_FUNDO,
    borderWidth: 1,
    borderColor: CORES.ERRO_BORDA,
    padding: 14,
    borderRadius: 10,
    marginBottom: 16,
  },
  mensagem: {
    color: CORES.TEXTO,
    fontSize: 14,
    lineHeight: 20,
  },
  botao: {
    marginTop: 10,
    paddingVertical: 10,
    paddingHorizontal: 14,
    alignSelf: 'flex-start',
  },
});
