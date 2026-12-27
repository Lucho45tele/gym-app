import React, { useCallback, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { listarAsistencia, marcarAsistencia } from '../db/asistencia';
import { useAuth } from '../auth/AuthContext';
import { T } from '../texts';

function currentYYYYMM(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}
function todayISO(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function shiftMonth(mes: string, delta: number): string {
  const [y, m] = mes.split('-').map(Number);
  const date = new Date(y, m - 1 + delta, 1);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}
function diasEnMes(mes: string): number {
  const [y, m] = mes.split('-').map(Number);
  return new Date(y, m, 0).getDate();
}
function offsetLunes(mes: string): number {
  const [y, m] = mes.split('-').map(Number);
  const first = new Date(y, m - 1, 1);
  return (first.getDay() + 6) % 7;
}

export default function AsistenciaScreen() {
  const { user } = useAuth();
  const [mes, setMes] = useState(currentYYYYMM());
  const [marked, setMarked] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const cargar = useCallback(async () => {
    if (!user) return;
    try {
      setLoading(true);
      const data = await listarAsistencia(user.id, mes);
      const s = new Set<string>();
      data.forEach((a) => { if (a.asistio) s.add(a.fecha); });
      setMarked(s); setError(null);
    } catch (e: any) { setError(e?.message ?? T.asistencia.errors.loadFailed); }
    finally { setLoading(false); }
  }, [mes, user]);

  useFocusEffect(useCallback(() => { cargar(); }, [cargar]));

  const hoy = todayISO();
  const [y, m] = mes.split('-').map(Number);
  const dias = diasEnMes(mes);
  const offset = offsetLunes(mes);
  const celdas: (number | null)[] = [];
  for (let i = 0; i < offset; i++) celdas.push(null);
  for (let d = 1; d <= dias; d++) celdas.push(d);
  while (celdas.length % 7 !== 0) celdas.push(null);
  const esMesActual = mes === currentYYYYMM();
  const diasBase = esMesActual ? new Date().getDate() : dias;
  const countAsistio = marked.size;
  const pct = diasBase > 0 ? Math.round((countAsistio / diasBase) * 100) : 0;

  async function onToggleDia(d: number) {
    if (saving || !user) return;
    const fecha = `${mes}-${String(d).padStart(2, '0')}`;
    const nuevo = !marked.has(fecha);
    setSaving(true);
    const prev = marked;
    const next = new Set(marked);
    if (nuevo) next.add(fecha); else next.delete(fecha);
    setMarked(next);
    try {
      await marcarAsistencia(user.id, fecha, nuevo);
    } catch (e: any) {
      setMarked(prev);
      setError(e?.message ?? T.asistencia.errors.markFailed);
    } finally { setSaving(false); }
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#f5f5f5' }} contentContainerStyle={{ padding: 16 }}>
      <View style={styles.monthHeader}>
        <TouchableOpacity onPress={() => setMes(shiftMonth(mes, -1))} style={styles.arrow}><Text style={styles.arrowText}>‹</Text></TouchableOpacity>
        <Text style={styles.monthTitle}>{T.common.months[m - 1]} {y}</Text>
        <TouchableOpacity onPress={() => setMes(shiftMonth(mes, 1))} style={styles.arrow}><Text style={styles.arrowText}>›</Text></TouchableOpacity>
      </View>
      <View style={styles.summaryCard}>
        <View style={styles.summaryBox}><Text style={styles.summaryValue}>{countAsistio}</Text><Text style={styles.summaryLabel}>{T.asistencia.days}</Text></View>
        <View style={styles.summaryDivider} />
        <View style={styles.summaryBox}><Text style={styles.summaryValue}>{pct}%</Text><Text style={styles.summaryLabel}>{T.asistencia.attendance}</Text></View>
      </View>
      {loading ? (
        <View style={{ padding: 40, alignItems: 'center' }}><ActivityIndicator size="large" color="#1e40af" /></View>
      ) : (
        <View style={styles.calendar}>
          <View style={styles.dowRow}>{T.common.weekdaysShort.map((d, i) => <Text key={i} style={styles.dowText}>{d}</Text>)}</View>
          <View style={styles.grid}>
            {celdas.map((d, idx) => {
              if (d === null) return <View key={idx} style={styles.cell} />;
              const fecha = `${mes}-${String(d).padStart(2, '0')}`;
              const isMarked = marked.has(fecha);
              const isToday = fecha === hoy;
              return (
                <TouchableOpacity key={idx} style={styles.cell} onPress={() => onToggleDia(d)} disabled={saving} activeOpacity={0.6}>
                  <View style={[styles.dayCircle, isMarked && styles.dayCircleMarked, isToday && !isMarked && styles.dayCircleToday]}>
                    <Text style={[styles.dayText, isMarked && styles.dayTextMarked, isToday && !isMarked && styles.dayTextToday]}>{d}</Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      )}
      {error && <Text style={styles.error}>{error}</Text>}
      <Text style={styles.hint}>{T.asistencia.hint}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  monthHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
  arrow: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8, backgroundColor: '#fff' },
  arrowText: { fontSize: 24, fontWeight: '700', color: '#1e40af', lineHeight: 26 },
  monthTitle: { fontSize: 18, fontWeight: '700', color: '#111' },
  summaryCard: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 16, borderLeftWidth: 4, borderLeftColor: '#1e40af' },
  summaryBox: { flex: 1, alignItems: 'center' },
  summaryDivider: { width: 1, backgroundColor: '#eee', marginHorizontal: 8 },
  summaryValue: { fontSize: 26, fontWeight: '800', color: '#1e40af' },
  summaryLabel: { fontSize: 11, color: '#888', textTransform: 'uppercase', letterSpacing: 0.5, marginTop: 2 },
  calendar: { backgroundColor: '#fff', borderRadius: 12, padding: 12, marginBottom: 16 },
  dowRow: { flexDirection: 'row', marginBottom: 8 },
  dowText: { width: '14.2857%', textAlign: 'center', fontSize: 12, fontWeight: '700', color: '#888' },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  cell: { width: '14.2857%', aspectRatio: 1, alignItems: 'center', justifyContent: 'center' },
  dayCircle: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
  dayCircleMarked: { backgroundColor: '#1e40af' },
  dayCircleToday: { borderWidth: 2, borderColor: '#1e40af' },
  dayText: { fontSize: 15, color: '#333', fontWeight: '600' },
  dayTextMarked: { color: '#fff' },
  dayTextToday: { color: '#1e40af' },
  error: { color: '#b91c1c', backgroundColor: '#fee2e2', padding: 10, borderRadius: 8, marginBottom: 8, fontSize: 13 },
  hint: { fontSize: 12, color: '#888', textAlign: 'center', marginTop: 8 },
});
