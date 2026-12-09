import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

const COR_VERDE = '#2E7D32';
const COR_TEXTO = '#FFFFFF';
const COR_PLACEHOLDER = '#C8E6C9';

export function CampoTexto({
  label,
  valor,
  onChangeText,
  placeholder,
  keyboardType,
  editable,
}) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        value={valor}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={COR_PLACEHOLDER}
        keyboardType={keyboardType}
        editable={editable}
        style={styles.campo}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    color: COR_TEXTO,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
  },
  campo: {
    backgroundColor: COR_VERDE,
    color: COR_TEXTO,
    fontSize: 15,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 10,
  },
});
