import React from 'react';
import { Text, TextInput, View } from 'react-native';

export function CampoTexto({
  label,
  valor,
  onChangeText,
  placeholder,
  keyboardType,
  editable,
}) {
  return (
    <View>
      <Text>{label}</Text>
      <TextInput
        value={valor}
        onChangeText={onChangeText}
        placeholder={placeholder}
        keyboardType={keyboardType}
        editable={editable}
      />
    </View>
  );
}
