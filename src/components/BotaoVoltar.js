import React from 'react';
import { Pressable, Text } from 'react-native';

export function BotaoVoltar({ onPress, desativado }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={desativado}
      accessibilityRole="button">
      <Text>‹ Voltar</Text>
    </Pressable>
  );
}
