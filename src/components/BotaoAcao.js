import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';

const COR_VERDE = '#2E7D32';
const COR_TEXTO = '#FFFFFF';

export function BotaoAcao(props) {
  const aCarregar = props.carregando === true;
  let desativado = props.desativado === true;
  if (aCarregar) {
    desativado = true;
  }

  let conteudo = <Text style={styles.texto}>{props.titulo}</Text>;
  if (aCarregar) {
    conteudo = <ActivityIndicator size="small" color={COR_TEXTO} />;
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
