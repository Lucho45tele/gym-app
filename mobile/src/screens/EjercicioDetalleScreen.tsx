import React from 'react';
import { ScrollView, StyleSheet, Text, View, Image } from 'react-native';
import { Ejercicio } from '../types';
import { T } from '../texts';

export default function EjercicioDetalleScreen({ route }: any) {
  const ejercicio: Ejercicio = route.params.ejercicio;
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20 }}>
      <Text style={styles.title}>{ejercicio.nombre}</Text>
      <Text style={styles.grupo}>{ejercicio.grupo_muscular}</Text>
      {ejercicio.imagen_url ? (
        <Image source={{ uri: ejercicio.imagen_url }} style={styles.image} />
      ) : null}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{T.ejercicioDetalle.howToTitle}</Text>
        <Text style={styles.body}>{ejercicio.descripcion_tecnica}</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{T.ejercicioDetalle.correctTitle}</Text>
        <Text style={styles.body}>{ejercicio.indicador_correcto}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  title: { fontSize: 26, fontWeight: 'bold', color: '#111' },
  grupo: { fontSize: 14, color: '#1e40af', fontWeight: '600', marginTop: 4, marginBottom: 20 },
  image: { width: '100%', height: 220, borderRadius: 12, marginBottom: 20 },
  section: { backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 12, borderLeftWidth: 4, borderLeftColor: '#1e40af' },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#111', marginBottom: 8 },
  body: { fontSize: 15, color: '#333', lineHeight: 22 },
});
