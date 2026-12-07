import React from 'react';
import { Pressable, Text } from 'react-native';

export function BotaoAcao({ titulo, onPress, desativado }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={desativado}
      accessibilityRole="button">
      <Text>{titulo}</Text>
    </Pressable>
  );
}
