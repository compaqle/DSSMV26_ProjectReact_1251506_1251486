import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CORES } from '../theme';
import { BotaoVoltar } from './BotaoVoltar';

export function CabecalhoEcra(props) {
  let blocoAcoes = null;
  if (props.acoes !== null && props.acoes !== undefined) {
    blocoAcoes = <View style={styles.acoes}>{props.acoes}</View>;
  }

  return (
    <View style={[styles.header, props.estilo]}>
      <View style={styles.esquerda}>
        <BotaoVoltar
          onPress={props.onVoltar}
          desativado={props.voltarDesativado}
        />
        <Text style={styles.titulo}>{props.titulo}</Text>
      </View>
      {blocoAcoes}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: CORES.DIVISOR,
    marginBottom: 20,
  },
  esquerda: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
  },
  titulo: {
    color: CORES.TEXTO,
    fontSize: 20,
    fontWeight: '700',
    marginLeft: 12,
    flexShrink: 1,
  },
  acoes: {
    flexDirection: 'row',
    gap: 8,
    marginLeft: 8,
  },
});
