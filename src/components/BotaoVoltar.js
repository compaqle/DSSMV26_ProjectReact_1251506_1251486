import React from 'react';
import { StyleSheet } from 'react-native';
import { CORES } from '../theme';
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
    backgroundColor: CORES.BOTAO_SECUNDARIO,
    borderWidth: 1,
    borderColor: CORES.BORDA_CAMPO,
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
});
