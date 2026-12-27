import React, { useState } from 'react';
import {
  ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View,
} from 'react-native';
import { useAuth } from '../auth/AuthContext';
import { actualizarPerfil } from '../db/perfil';
import { calcularImc } from '../utils/imc';
import DateInput, { isValidDate } from '../components/DateInput';
import { scheduleTestReminder } from '../notifications/mediciones';
import { T } from '../texts';

export default function PerfilScreen({ navigation }: any) {
  const { user, refreshUser } = useAuth();
  const [peso, setPeso] = useState(user?.peso_kg != null ? String(user.peso_kg) : '');
  const [altura, setAltura] = useState(user?.altura_cm != null ? String(user.altura_cm) : '');
  const [fechaNac, setFechaNac] = useState(user?.fecha_nacimiento ?? '');
  const [sexo, setSexo] = useState<string | null>(user?.sexo ?? null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [okMsg, setOkMsg] = useState<string | null>(null);
  const [testMsg, setTestMsg] = useState<string | null>(null);

  const imcPreview = calcularImc(
    peso ? parseFloat(peso.replace(',', '.')) : null,
    altura ? parseFloat(altura.replace(',', '.')) : null,
  );

  async function onSave() {
    if (!user) return;
    setError(null); setOkMsg(null);
    const pesoNum = peso.trim() === '' ? null : parseFloat(peso.replace(',', '.'));
    const alturaNum = altura.trim() === '' ? null : parseFloat(altura.replace(',', '.'));
    if (pesoNum !== null && (isNaN(pesoNum) || pesoNum <= 0)) { setError(T.perfil.errors.invalidWeight); return; }
    if (alturaNum !== null && (isNaN(alturaNum) || alturaNum <= 0)) { setError(T.perfil.errors.invalidHeight); return; }
    let fechaValida: string | null = null;
    if (fechaNac.trim() !== '') {
      if (!isValidDate(fechaNac.trim())) { setError(T.perfil.errors.invalidBirthDate); return; }
      fechaValida = fechaNac.trim();
    }
    setSaving(true);
    try {
      await actualizarPerfil(user.id, { peso_kg: pesoNum, altura_cm: alturaNum, fecha_nacimiento: fechaValida, sexo });
      await refreshUser();
      setOkMsg(T.perfil.savedOk);
    } catch (e: any) { setError(e?.message ?? T.perfil.errors.saveFailed); }
    finally { setSaving(false); }
  }

  async function onTestNotification() {
    setTestMsg(null);
    if (Platform.OS === 'web') { setTestMsg(T.perfil.testWebOnly); return; }
    const ok = await scheduleTestReminder(5);
    setTestMsg(ok ? T.perfil.testProgrammed : T.perfil.testFailed);
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: '#f5f5f5' }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Text style={styles.sectionTitle}>{T.perfil.sections.physical}</Text>
        <Text style={styles.label}>{T.perfil.labels.weight}</Text>
        <TextInput style={styles.input} keyboardType="decimal-pad" value={peso} onChangeText={setPeso} placeholder={T.perfil.placeholders.weight} editable={!saving} />
        <Text style={styles.label}>{T.perfil.labels.height}</Text>
        <TextInput style={styles.input} keyboardType="decimal-pad" value={altura} onChangeText={setAltura} placeholder={T.perfil.placeholders.height} editable={!saving} />
        {imcPreview && (
          <View style={styles.imcBox}>
            <Text style={styles.imcLabel}>{T.perfil.imcLabel}</Text>
            <Text style={[styles.imcValor, { color: imcPreview.color }]}>{imcPreview.valor} — {imcPreview.categoria}</Text>
          </View>
        )}
        <Text style={styles.label}>{T.perfil.labels.birthDate}</Text>
        <DateInput value={fechaNac} onChange={setFechaNac} editable={!saving} />
        <Text style={styles.label}>{T.perfil.labels.sex}</Text>
        <View style={styles.sexoRow}>
          {T.perfil.sexOptions.map((opt) => (
            <TouchableOpacity key={opt.value} style={[styles.sexoBtn, sexo === opt.value && styles.sexoBtnActive]} onPress={() => setSexo(opt.value === sexo ? null : opt.value)} disabled={saving}>
              <Text style={[styles.sexoBtnText, sexo === opt.value && styles.sexoBtnTextActive]}>{opt.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
        {error && <Text style={styles.error}>{error}</Text>}
        {okMsg && <Text style={styles.ok}>{okMsg}</Text>}
        <TouchableOpacity style={[styles.button, saving && { opacity: 0.6 }]} onPress={onSave} disabled={saving}>
          {saving ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>{T.common.save}</Text>}
        </TouchableOpacity>
        <View style={styles.divider} />
        <Text style={styles.sectionTitle}>{T.perfil.sections.notifications}</Text>
        <Text style={styles.help}>{T.perfil.notificationsHelp}</Text>
        <TouchableOpacity style={styles.testBtn} onPress={onTestNotification}>
          <Text style={styles.testBtnText}>{T.perfil.testButton}</Text>
        </TouchableOpacity>
        {testMsg && <Text style={styles.testMsg}>{testMsg}</Text>}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  sectionTitle: { fontSize: 17, fontWeight: '700', color: '#111', marginBottom: 12 },
  label: { fontSize: 13, color: '#666', marginBottom: 4, marginTop: 8 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 10, fontSize: 16, backgroundColor: '#fff' },
  imcBox: { backgroundColor: '#fff', borderRadius: 10, padding: 14, marginTop: 12, borderLeftWidth: 4, borderLeftColor: '#1e40af' },
  imcLabel: { fontSize: 12, color: '#666', textTransform: 'uppercase', letterSpacing: 0.5 },
  imcValor: { fontSize: 18, fontWeight: '800', marginTop: 4 },
  sexoRow: { flexDirection: 'row', gap: 8, marginTop: 4 },
  sexoBtn: { flex: 1, paddingVertical: 10, alignItems: 'center', borderWidth: 1, borderColor: '#ccc', borderRadius: 8, backgroundColor: '#fff' },
  sexoBtnActive: { backgroundColor: '#1e40af', borderColor: '#1e40af' },
  sexoBtnText: { fontSize: 14, color: '#333', fontWeight: '600' },
  sexoBtnTextActive: { color: '#fff' },
  error: { color: '#b91c1c', backgroundColor: '#fee2e2', padding: 10, borderRadius: 8, marginTop: 12, fontSize: 14 },
  ok: { color: '#166534', backgroundColor: '#dcfce7', padding: 10, borderRadius: 8, marginTop: 12, fontSize: 14 },
  button: { backgroundColor: '#1e40af', paddingVertical: 14, borderRadius: 10, alignItems: 'center', marginTop: 20 },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  divider: { height: 1, backgroundColor: '#e5e5e5', marginVertical: 24 },
  help: { fontSize: 13, color: '#666', marginBottom: 12, lineHeight: 18 },
  testBtn: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#1e40af', paddingVertical: 12, borderRadius: 10, alignItems: 'center' },
  testBtnText: { color: '#1e40af', fontWeight: '700', fontSize: 15 },
  testMsg: { fontSize: 13, color: '#1e40af', marginTop: 10, textAlign: 'center' },
});
