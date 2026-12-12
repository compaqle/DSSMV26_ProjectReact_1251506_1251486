import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

const COR_VERDE = '#2E7D32';
const COR_TEXTO = '#FFFFFF';

export function BotaoAcao(props) {
  return (
    <Pressable
      onPress={props.onPress}
      disabled={props.desativado}
      accessibilityRole="button"
      style={styles.botao}>
      <Text style={styles.texto}>{props.titulo}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  botao: {
    backgroundColor: COR_VERDE,
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  texto: {
    color: COR_TEXTO,
    fontSize: 15,
    fontWeight: '600',
  },
});
