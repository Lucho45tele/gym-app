import React, { useState } from 'react';
import {
  ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity,
} from 'react-native';
import { crearMedicion } from '../db/mediciones';
import DateInput, { isValidDate } from '../components/DateInput';
import { scheduleMonthlyReminder } from '../notifications/mediciones';
import { useAuth } from '../auth/AuthContext';
import { T } from '../texts';

function todayISO(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export default function MedicionFormScreen({ navigation }: any) {
  const { user } = useAuth();
  const [fecha, setFecha] = useState(todayISO());
  const [peso, setPeso] = useState('');
  const [brazo, setBrazo] = useState('');
  const [torso, setTorso] = useState('');
  const [cintura, setCintura] = useState('');
  const [pierna, setPierna] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const parse = (s: string): number | null => {
    const t = s.trim();
    if (t === '') return null;
    const n = parseFloat(t.replace(',', '.'));
    return isNaN(n) || n <= 0 ? null : n;
  };

  async function onSave() {
    if (!user) return;
    setError(null);
    if (!isValidDate(fecha.trim())) { setError(T.medicionForm.errors.invalidDate); return; }
    const pesoN = parse(peso), brazoN = parse(brazo), torsoN = parse(torso), cinturaN = parse(cintura), piernaN = parse(pierna);
    if (pesoN === null && brazoN === null && torsoN === null && cinturaN === null && piernaN === null) { setError(T.medicionForm.errors.noMeasurements); return; }
    if ((peso && pesoN === null) || (brazo && brazoN === null) || (torso && torsoN === null) || (cintura && cinturaN === null) || (pierna && piernaN === null)) { setError(T.medicionForm.errors.invalidMeasurement); return; }
    setSaving(true);
    try {
      await crearMedicion({ usuarioId: user.id, fecha: fecha.trim(), peso_kg: pesoN, brazo_cm: brazoN, torso_cm: torsoN, cintura_cm: cinturaN, pierna_cm: piernaN });
      scheduleMonthlyReminder();
      navigation.goBack();
    } catch (e: any) { setError(e?.message ?? T.medicionForm.errors.saveFailed); }
    finally { setSaving(false); }
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: '#f5f5f5' }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Text style={styles.label}>{T.medicionForm.labels.date}</Text>
        <DateInput value={fecha} onChange={setFecha} editable={!saving} />
        <Text style={styles.label}>{T.medicionForm.labels.weight}</Text>
        <TextInput style={styles.input} keyboardType="decimal-pad" value={peso} onChangeText={setPeso} placeholder={T.medicionForm.placeholders.weight} editable={!saving} />
        <Text style={styles.label}>{T.medicionForm.labels.arm}</Text>
        <TextInput style={styles.input} keyboardType="decimal-pad" value={brazo} onChangeText={setBrazo} placeholder={T.medicionForm.placeholders.arm} editable={!saving} />
        <Text style={styles.label}>{T.medicionForm.labels.torso}</Text>
        <TextInput style={styles.input} keyboardType="decimal-pad" value={torso} onChangeText={setTorso} placeholder={T.medicionForm.placeholders.torso} editable={!saving} />
        <Text style={styles.label}>{T.medicionForm.labels.waist}</Text>
        <TextInput style={styles.input} keyboardType="decimal-pad" value={cintura} onChangeText={setCintura} placeholder={T.medicionForm.placeholders.waist} editable={!saving} />
        <Text style={styles.label}>{T.medicionForm.labels.leg}</Text>
        <TextInput style={styles.input} keyboardType="decimal-pad" value={pierna} onChangeText={setPierna} placeholder={T.medicionForm.placeholders.leg} editable={!saving} />
        {error && <Text style={styles.error}>{error}</Text>}
        <TouchableOpacity style={[styles.button, saving && { opacity: 0.6 }]} onPress={onSave} disabled={saving}>
          {saving ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>{T.common.save}</Text>}
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: 13, color: '#666', marginBottom: 4, marginTop: 8 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 10, fontSize: 16, backgroundColor: '#fff' },
  error: { color: '#b91c1c', backgroundColor: '#fee2e2', padding: 10, borderRadius: 8, marginTop: 12, fontSize: 14 },
  button: { backgroundColor: '#1e40af', paddingVertical: 14, borderRadius: 10, alignItems: 'center', marginTop: 20 },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
