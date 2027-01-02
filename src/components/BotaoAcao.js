import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import { CORES } from '../theme';

export function BotaoAcao(props) {
  const aCarregar = props.carregando === true;
  let desativado = props.desativado === true;
  if (aCarregar) {
    desativado = true;
  }

  let conteudo = <Text style={styles.texto}>{props.titulo}</Text>;
  if (aCarregar) {
    conteudo = <ActivityIndicator size="small" color={CORES.TEXTO} />;
  }

  return (
    <Pressable
      onPress={props.onPress}
      disabled={desativado}
      accessibilityRole="button"
      style={[styles.botao, props.estilo]}>
      {conteudo}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  botao: {
    backgroundColor: CORES.VERDE,
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  texto: {
    color: CORES.TEXTO,
    fontSize: 15,
    fontWeight: '600',
  },
});
