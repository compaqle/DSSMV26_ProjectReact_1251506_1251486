import React, { useEffect, useRef } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import {
  abrirCriarHorta,
  carregarHortas,
  selecionarHorta,
} from '../actions';
import { HortaCard } from '../components';

export function HortasScreen() {
  const dispatch = useDispatch();
  const { hortas, carregando, erro } = useSelector(state => state.horta);
  const jaCarregouInicial = useRef(false);

  useEffect(() => {
    if (jaCarregouInicial.current) {
      return;
    }
    jaCarregouInicial.current = true;
    if (hortas.length === 0 && !carregando && !erro) {
      dispatch(carregarHortas());
    }
  }, [dispatch, hortas.length, carregando, erro]);

  const handleSelecionar = horta => {
    if (horta?.id) {
      dispatch(selecionarHorta(horta.id));
    }
  };

  const renderEmptyComponent = () => {
    if (carregando) {
      return (
        <View style={styles.estadoCentro}>
          <ActivityIndicator size="large" color="#2E7D32" />
          <Text style={styles.estadoTexto}>A carregar hortas...</Text>
        </View>
      );
    }

    if (erro) {
      return null;
    }

    return (
      <View style={styles.estadoCentro}>
        <Text style={styles.estadoTexto}>
          Ainda não existem hortas registadas.
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={styles.titulo}>PlantKeep</Text>
          <Text style={styles.subtitulo}>As minhas hortas</Text>
        </View>

        <View style={styles.headerActions}>
          <Pressable
            onPress={() => dispatch(abrirCriarHorta())}
            style={({ pressed }) => [
              styles.botaoNova,
              pressed && styles.botaoPressed,
            ]}>
            <Text style={styles.botaoAtualizarTexto}>+ Nova</Text>
          </Pressable>

          <Pressable
            onPress={() => dispatch(carregarHortas())}
            disabled={carregando}
            style={({ pressed }) => [
              styles.botaoAtualizar,
              carregando && styles.botaoDesativado,
              pressed && styles.botaoPressed,
            ]}>
            <Text style={styles.botaoAtualizarTexto}>
              {carregando ? '...' : 'Atualizar'}
            </Text>
          </Pressable>
        </View>
      </View>

      {erro ? (
        <View style={styles.erroBox}>
          <Text style={styles.erroTexto}>{erro}</Text>
          <Pressable
            onPress={() => dispatch(carregarHortas())}
            style={({ pressed }) => [
              styles.botaoTentar,
              pressed && styles.botaoPressed,
            ]}>
            <Text style={styles.botaoTentarTexto}>Tentar novamente</Text>
          </Pressable>
        </View>
      ) : null}

      <FlatList
        data={hortas}
        keyExtractor={(item, index) => item.id || `${item.nome}-${index}`}
        renderItem={({ item }) => (
          <HortaCard horta={item} onPress={handleSelecionar} />
        )}
        contentContainerStyle={
          hortas.length === 0 ? styles.listaVaziaContent : styles.listaContent
        }
        ListEmptyComponent={renderEmptyComponent}
        refreshControl={
          <RefreshControl
            refreshing={carregando && hortas.length > 0}
            onRefresh={() => dispatch(carregarHortas())}
            tintColor="#2E7D32"
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F8F4',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
  },
  headerText: {
    flex: 1,
    paddingRight: 12,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  titulo: {
    fontSize: 26,
    fontWeight: '800',
    color: '#17231A',
  },
  subtitulo: {
    fontSize: 15,
    marginTop: 2,
    color: '#415546',
  },
  botaoNova: {
    backgroundColor: '#1B5E20',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  botaoAtualizar: {
    backgroundColor: '#2E7D32',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  botaoAtualizarTexto: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
  botaoDesativado: {
    opacity: 0.6,
  },
  botaoPressed: {
    opacity: 0.8,
  },
  erroBox: {
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 10,
    borderWidth: 1,
    padding: 12,
    backgroundColor: '#FDECEC',
    borderColor: '#F5C2C2',
  },
  erroTexto: {
    fontSize: 14,
    color: '#8E1F1F',
  },
  botaoTentar: {
    marginTop: 10,
    alignSelf: 'flex-start',
    backgroundColor: '#B71C1C',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  botaoTentarTexto: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
  listaContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  listaVaziaContent: {
    flexGrow: 1,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  estadoCentro: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 32,
  },
  estadoTexto: {
    fontSize: 15,
    marginTop: 12,
    textAlign: 'center',
    color: '#415546',
  },
});
