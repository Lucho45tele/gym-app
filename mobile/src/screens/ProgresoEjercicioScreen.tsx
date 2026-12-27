import React, { useCallback, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { listarRegistros } from '../db/registros';
import { RegistroSerie } from '../types';
import { useAuth } from '../auth/AuthContext';
import { T } from '../texts';

function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-');
  return `${parseInt(d, 10)} ${T.common.monthsShort[parseInt(m, 10) - 1]} ${y}`;
}

export default function ProgresoEjercicioScreen({ route, navigation }: any) {
  const { user } = useAuth();
  const { ejercicioId, ejercicioNombre } = route.params as { ejercicioId: number; ejercicioNombre: string; };
  const [registros, setRegistros] = useState<RegistroSerie[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const cargar = useCallback(async () => {
    if (!user) return;
    try {
      setRegistros(await listarRegistros(user.id, ejercicioId));
      setError(null);
    } catch (e: any) { setError(e?.message ?? T.progreso.errorLoading); }
  }, [ejercicioId, user]);

  useFocusEffect(useCallback(() => { cargar(); }, [cargar]));

  if (error) return (<View style={styles.center}><Text style={styles.err}>{error}</Text></View>);
  if (!registros) return (<View style={styles.center}><ActivityIndicator size="large" color="#1e40af" /></View>);

  const record = registros.length > 0 ? Math.max(...registros.map((r) => r.peso_kg)) : null;
  const recordReg = record != null ? registros.find((r) => r.peso_kg === record) : null;
  const first = registros.length > 0 ? registros[registros.length - 1] : null;
  const last = registros.length > 0 ? registros[0] : null;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#f5f5f5' }} contentContainerStyle={{ padding: 20 }}>
      <Text style={styles.title}>{ejercicioNombre}</Text>
      {record != null ? (
        <View style={styles.recordCard}>
          <Text style={styles.recordLabel}>{T.progreso.recordLabel}</Text>
          <Text style={styles.recordValue}>{record} kg</Text>
          {recordReg && <Text style={styles.recordMeta}>{formatDate(recordReg.fecha)} · {recordReg.repeticiones} reps × {recordReg.series} series</Text>}
        </View>
      ) : (
        <View style={styles.recordCard}>
          <Text style={styles.recordLabel}>{T.progreso.recordLabel}</Text>
          <Text style={styles.recordValue}>{T.progreso.noRecord}</Text>
          <Text style={styles.recordMeta}>{T.progreso.noRecordsMeta}</Text>
        </View>
      )}
      <View style={styles.statsRow}>
        <View style={styles.statBox}><Text style={styles.statValue}>{registros.length}</Text><Text style={styles.statLabel}>{T.progreso.stats.sessions}</Text></View>
        <View style={styles.statBox}><Text style={styles.statValue}>{first ? `${first.peso_kg} kg` : '—'}</Text><Text style={styles.statLabel}>{T.progreso.stats.first}</Text></View>
        <View style={styles.statBox}><Text style={styles.statValue}>{last ? `${last.peso_kg} kg` : '—'}</Text><Text style={styles.statLabel}>{T.progreso.stats.last}</Text></View>
      </View>
      <TouchableOpacity style={styles.addBtn} onPress={() => navigation.navigate('RegistrarSerie', { ejercicioId, ejercicioNombre })}>
        <Text style={styles.addBtnText}>{T.progreso.addBtn}</Text>
      </TouchableOpacity>
      <Text style={styles.sectionTitle}>{T.progreso.historyTitle}</Text>
      {registros.length === 0 ? (
        <Text style={styles.vacio}>{T.progreso.emptyHistory}</Text>
      ) : registros.map((r) => (
        <View key={r.id} style={styles.histRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.histWeight}>{r.peso_kg} kg</Text>
            <Text style={styles.histMeta}>{r.repeticiones} reps × {r.series} series</Text>
            {r.notas ? <Text style={styles.histNotas}>“{r.notas}”</Text> : null}
          </View>
          <Text style={styles.histDate}>{formatDate(r.fecha)}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  err: { color: '#b91c1c', fontWeight: '600', textAlign: 'center', fontSize: 16 },
  title: { fontSize: 22, fontWeight: '700', color: '#111', marginBottom: 16 },
  recordCard: { backgroundColor: '#1e40af', borderRadius: 12, padding: 20, alignItems: 'center', marginBottom: 16 },
  recordLabel: { color: '#bfdbfe', fontSize: 13, fontWeight: '700', letterSpacing: 1, marginBottom: 4 },
  recordValue: { color: '#fff', fontSize: 40, fontWeight: '800' },
  recordMeta: { color: '#dbeafe', fontSize: 12, marginTop: 6 },
  statsRow: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  statBox: { flex: 1, backgroundColor: '#fff', borderRadius: 10, padding: 12, alignItems: 'center' },
  statValue: { fontSize: 18, fontWeight: '700', color: '#111' },
  statLabel: { fontSize: 11, color: '#888', marginTop: 2, textTransform: 'uppercase' },
  addBtn: { backgroundColor: '#1e40af', paddingVertical: 14, borderRadius: 10, alignItems: 'center', marginBottom: 20 },
  addBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#111', marginBottom: 10 },
  vacio: { color: '#888', textAlign: 'center', marginTop: 20 },
  histRow: { backgroundColor: '#fff', borderRadius: 10, padding: 14, marginBottom: 8, flexDirection: 'row', alignItems: 'center', borderLeftWidth: 3, borderLeftColor: '#1e40af' },
  histWeight: { fontSize: 16, fontWeight: '700', color: '#111' },
  histMeta: { fontSize: 12, color: '#666', marginTop: 2 },
  histNotas: { fontSize: 12, color: '#888', fontStyle: 'italic', marginTop: 4 },
  histDate: { fontSize: 12, color: '#888', marginLeft: 12 },
});
