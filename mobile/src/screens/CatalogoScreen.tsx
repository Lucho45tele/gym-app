import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View,
} from 'react-native';
import { listarEjercicios } from '../db/ejercicios';
import { Ejercicio } from '../types';
import { T } from '../texts';

export default function CatalogoScreen({ route, navigation }: any) {
  const mode: string | undefined = route.params?.mode;
  const [ejercicios, setEjercicios] = useState<Ejercicio[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const data = await listarEjercicios();
        setEjercicios(data);
      } catch (e: any) {
        setError(e?.message ?? T.catalogo.errorLoading);
      }
    })();
  }, []);

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.err}>{error}</Text>
      </View>
    );
  }
  if (!ejercicios) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#1e40af" />
      </View>
    );
  }
  return (
    <FlatList
      data={ejercicios}
      keyExtractor={(item) => String(item.id)}
      contentContainerStyle={{ padding: 16 }}
      ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={styles.item}
          onPress={() => {
            if (mode === 'registrar') {
              navigation.navigate('RegistrarSerie', {
                ejercicioId: item.id,
                ejercicioNombre: item.nombre,
              });
            } else {
              navigation.navigate('EjercicioDetalle', { ejercicio: item });
            }
          }}
        >
          <Text style={styles.itemTitle}>{item.nombre}</Text>
          <Text style={styles.itemSub}>{item.grupo_muscular}</Text>
        </TouchableOpacity>
      )}
    />
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  err: { color: '#b91c1c', fontWeight: '600', textAlign: 'center', fontSize: 16 },
  item: {
    backgroundColor: '#fff', borderRadius: 10, padding: 14,
    borderLeftWidth: 3, borderLeftColor: '#1e40af',
  },
  itemTitle: { fontSize: 16, fontWeight: '600', color: '#111' },
  itemSub: { fontSize: 13, color: '#666', marginTop: 2 },
});
