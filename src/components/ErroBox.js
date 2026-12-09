import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const COR_ERRO = '#B3261E';
const COR_TEXTO = '#FFFFFF';
const COR_VERDE = '#2E7D32';

export function ErroBox({ mensagem, onRepetir }) {
  let botaoRepetir = null;
  if (onRepetir !== null && onRepetir !== undefined) {
    botaoRepetir = (
      <Pressable
        onPress={onRepetir}
        accessibilityRole="button"
        style={styles.botao}>
        <Text style={styles.textoBotao}>Tentar novamente</Text>
      </Pressable>
    );
  }

  return (
    <View style={styles.caixa}>
      <Text style={styles.mensagem}>{mensagem}</Text>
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
    backgroundColor: COR_VERDE,
    marginTop: 10,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    alignSelf: 'flex-start',
  },
  textoBotao: {
    color: COR_TEXTO,
    fontSize: 14,
    fontWeight: '600',
  },
});
