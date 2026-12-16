import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { BotaoAcao } from './BotaoAcao';

const COR_ERRO = '#B3261E';
const COR_TEXTO = '#FFFFFF';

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
    backgroundColor: COR_ERRO,
    padding: 14,
    borderRadius: 10,
    marginBottom: 16,
  },
  mensagem: {
    color: COR_TEXTO,
    fontSize: 14,
  },
  botao: {
    marginTop: 10,
    paddingVertical: 10,
    paddingHorizontal: 14,
    alignSelf: 'flex-start',
  },
});
