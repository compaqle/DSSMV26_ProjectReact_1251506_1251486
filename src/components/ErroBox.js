import React from 'react';
import { Pressable, Text, View } from 'react-native';

export function ErroBox({ mensagem, onRepetir }) {
  let botaoRepetir = null;
  if (onRepetir !== null && onRepetir !== undefined) {
    botaoRepetir = (
      <Pressable onPress={onRepetir} accessibilityRole="button">
        <Text>Tentar novamente</Text>
      </Pressable>
    );
  }

  return (
    <View>
      <Text>{mensagem}</Text>
      {botaoRepetir}
    </View>
  );
}
