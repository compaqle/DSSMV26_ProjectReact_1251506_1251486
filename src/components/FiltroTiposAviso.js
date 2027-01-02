import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { CORES } from '../theme';

export function FiltroTiposAviso(props) {
  const todosAtivo = props.tiposSelecionados.length === 0;

  let estiloChipTodos = [styles.chip, styles.chipInativo];
  let estiloTextoTodos = [styles.textoChip, styles.textoInativo];
  if (todosAtivo) {
    estiloChipTodos = [
      styles.chip,
      {
        backgroundColor: CORES.VERDE,
        borderColor: CORES.VERDE,
      },
    ];
    estiloTextoTodos = [styles.textoChip, styles.textoAtivo];
  }

  const chipsTipo = props.opcoes.map(function criarChip(opcao) {
    const ativo = props.tiposSelecionados.includes(opcao.tipo);

    let estiloChip = [
      styles.chip,
      styles.chipInativo,
      { borderColor: opcao.cor },
    ];
    let estiloTexto = [styles.textoChip, styles.textoInativo];
    if (ativo) {
      estiloChip = [
        styles.chip,
        {
          backgroundColor: opcao.cor,
          borderColor: opcao.cor,
        },
      ];
      estiloTexto = [styles.textoChip, styles.textoAtivo];
    }

    function aoPremirTipo() {
      props.onAlternarTipo(opcao.tipo);
    }

    return (
      <Pressable
        key={opcao.tipo}
        onPress={aoPremirTipo}
        accessibilityRole="button"
        accessibilityState={{ selected: ativo }}
        style={estiloChip}>
        <Text style={estiloTexto}>
          {opcao.etiqueta} ({opcao.quantidade})
        </Text>
      </Pressable>
    );
  });

  return (
    <View style={styles.wrapper}>
      <ScrollView
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.lista}>
        <Pressable
          onPress={props.onLimparFiltros}
          accessibilityRole="button"
          accessibilityState={{ selected: todosAtivo }}
          style={estiloChipTodos}>
          <Text style={estiloTextoTodos}>Todos ({props.totalAvisos})</Text>
        </Pressable>
        {chipsTipo}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 10,
  },
  lista: {
    paddingHorizontal: 16,
    gap: 8,
    alignItems: 'center',
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 18,
    borderWidth: 1,
  },
  chipInativo: {
    backgroundColor: CORES.CARTAO,
    borderColor: CORES.BORDA_CAMPO,
  },
  textoChip: {
    fontSize: 13,
  },
  textoAtivo: {
    color: CORES.TEXTO,
    fontWeight: '700',
  },
  textoInativo: {
    color: CORES.TEXTO_SECUNDARIO,
    fontWeight: '600',
  },
});
