import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity,
} from 'react-native';
import { crearRegistro, listarRegistros } from '../db/registros';
import { useAuth } from '../auth/AuthContext';
import { T } from '../texts';

function todayISO(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export default function RegistrarSerieScreen({ route, navigation }: any) {
  const { user } = useAuth();
  const { ejercicioId, ejercicioNombre } = route.params as { ejercicioId: number; ejercicioNombre: string; };
  const [peso, setPeso] = useState('');
  const [reps, setReps] = useState('');
  const [series, setSeries] = useState('');
  const [notas, setNotas] = useState('');
  const [record, setRecord] = useState<number | null>(null);
  const [loadingInit, setLoadingInit] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      if (!user) return;
      try {
        const regs = await listarRegistros(user.id, ejercicioId);
        if (regs.length > 0) {
          setRecord(Math.max(...regs.map((r) => r.peso_kg)));
          const last = regs[0];
          setPeso(String(last.peso_kg));
          setReps(String(last.repeticiones));
          setSeries(String(last.series));
        }
      } catch {} finally { setLoadingInit(false); }
    })();
  }, [ejercicioId, user]);

  async function onSave() {
    if (!user) return;
    setError(null);
    const pesoNum = parseFloat(peso.replace(',', '.'));
    const repsNum = parseInt(reps, 10);
    const seriesNum = parseInt(series, 10);
    if (isNaN(pesoNum) || pesoNum <= 0) { setError(T.registrarSerie.errors.invalidWeight); return; }
    if (isNaN(repsNum) || repsNum < 1) { setError(T.registrarSerie.errors.invalidReps); return; }
    if (isNaN(seriesNum) || seriesNum < 1) { setError(T.registrarSerie.errors.invalidSets); return; }
    setSaving(true);
    try {
      await crearRegistro({ usuarioId: user.id, ejercicio_id: ejercicioId, fecha: todayISO(), peso_kg: pesoNum, repeticiones: repsNum, series: seriesNum, notas: notas.trim() || null });
      navigation.goBack();
    } catch (e: any) { setError(e?.message ?? T.registrarSerie.errors.saveFailed); }
    finally { setSaving(false); }
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: '#f5f5f5' }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Text style={styles.title}>{ejercicioNombre}</Text>
        {!loadingInit && (
          <Text style={styles.recordLine}>
            {record != null ? T.registrarSerie.recordCurrent(record) : T.registrarSerie.noRecords}
          </Text>
        )}
        <Text style={styles.label}>{T.registrarSerie.labels.weight}</Text>
        <TextInput style={styles.input} keyboardType="decimal-pad" value={peso} onChangeText={setPeso} placeholder={T.registrarSerie.placeholders.weight} editable={!saving} />
        <Text style={styles.label}>{T.registrarSerie.labels.reps}</Text>
        <TextInput style={styles.input} keyboardType="number-pad" value={reps} onChangeText={setReps} placeholder={T.registrarSerie.placeholders.reps} editable={!saving} />
        <Text style={styles.label}>{T.registrarSerie.labels.sets}</Text>
        <TextInput style={styles.input} keyboardType="number-pad" value={series} onChangeText={setSeries} placeholder={T.registrarSerie.placeholders.sets} editable={!saving} />
        <Text style={styles.label}>{T.registrarSerie.labels.notes}</Text>
        <TextInput style={[styles.input, { minHeight: 80, textAlignVertical: 'top' }]} value={notas} onChangeText={setNotas} placeholder={T.registrarSerie.placeholders.notes} multiline editable={!saving} />
        {error && <Text style={styles.error}>{error}</Text>}
        <TouchableOpacity style={[styles.button, saving && { opacity: 0.6 }]} onPress={onSave} disabled={saving}>
          {saving ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>{T.common.save}</Text>}
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 22, fontWeight: '700', color: '#111', marginBottom: 8 },
  recordLine: { fontSize: 14, color: '#1e40af', fontWeight: '600', marginBottom: 20 },
  label: { fontSize: 13, color: '#666', marginBottom: 4, marginTop: 8 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 10, fontSize: 16, backgroundColor: '#fff' },
  error: { color: '#b91c1c', backgroundColor: '#fee2e2', padding: 10, borderRadius: 8, marginTop: 12, fontSize: 14 },
  button: { backgroundColor: '#1e40af', paddingVertical: 14, borderRadius: 10, alignItems: 'center', marginTop: 20 },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
