import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { CORES } from '../theme';

export function CampoTexto(props) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{props.label}</Text>
      <TextInput
        value={props.valor}
        onChangeText={props.onChangeText}
        placeholder={props.placeholder}
        placeholderTextColor={CORES.PLACEHOLDER}
        keyboardType={props.keyboardType}
        editable={props.editable}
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
    color: CORES.TEXTO,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
  },
  campo: {
    backgroundColor: CORES.CAMPO,
    borderWidth: 1,
    borderColor: CORES.BORDA_CAMPO,
    color: CORES.TEXTO,
    fontSize: 15,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 10,
  },
});
