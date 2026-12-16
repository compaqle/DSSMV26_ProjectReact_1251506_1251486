import React from 'react';
import { StyleSheet } from 'react-native';
import { BotaoAcao } from './BotaoAcao';

export function BotaoVoltar(props) {
  return (
    <BotaoAcao
      titulo="‹ Voltar"
      onPress={props.onPress}
      desativado={props.desativado}
      estilo={styles.botao}
    />
  );
}

const styles = StyleSheet.create({
  botao: {
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
});
