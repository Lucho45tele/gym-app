import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator, FlatList, Modal, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View, Alert,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import {
  obtenerRutina, eliminarRutina, agregarDia, eliminarDia,
  agregarEjercicio, eliminarEjercicio, actualizarObjetivosEjercicio,
} from '../db/rutinas';
import { getRecord } from '../db/registros';
import { getCatalogo } from '../db/ejercicios';
import { Ejercicio, Rutina, RutinaDia, RutinaEjercicio } from '../types';
import { useAuth } from '../auth/AuthContext';
import { T } from '../texts';

function confirmar(mensaje: string): Promise<boolean> {
  if (Platform.OS === 'web') return Promise.resolve(window.confirm(mensaje));
  return new Promise((resolve) => {
    Alert.alert(T.common.confirm, mensaje, [
      { text: T.common.cancel, onPress: () => resolve(false), style: 'cancel' },
      { text: T.common.yes, onPress: () => resolve(true), style: 'destructive' },
    ]);
  });
}

export default function RutinaDetalleScreen({ route, navigation }: any) {
  const { user } = useAuth();
  const rutinaId: number = route.params.rutinaId;
  const [rutina, setRutina] = useState<Rutina | null>(null);
  const [catalogo, setCatalogo] = useState<Ejercicio[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pickerDia, setPickerDia] = useState<RutinaDia | null>(null);
  const [busqueda, setBusqueda] = useState('');
  const [editando, setEditando] = useState<{ diaId: number; re: RutinaEjercicio } | null>(null);
  const [editSeries, setEditSeries] = useState('');
  const [editReps, setEditReps] = useState('');
  const [savingEdit, setSavingEdit] = useState(false);
  const [menuEj, setMenuEj] = useState<{ diaId: number; re: RutinaEjercicio; ej?: Ejercicio } | null>(null);
  const [menuRecord, setMenuRecord] = useState<number | null>(null);
  const [menuLoading, setMenuLoading] = useState(false);

  const cargar = useCallback(async () => {
    try {
      setLoading(true);
      const [r, c] = await Promise.all([obtenerRutina(rutinaId), getCatalogo()]);
      setRutina(r);
      setCatalogo(c);
      setError(null);
    } catch (e: any) {
      setError(e?.message ?? T.rutinaDetalle.errors.loadFailed);
    } finally {
      setLoading(false);
    }
  }, [rutinaId]);

  useFocusEffect(useCallback(() => { cargar(); }, [cargar]));

  const ejById = (id: number) => catalogo.find((e) => e.id === id);

  async function onAddDay() {
    if (!rutina) return;
    const next = rutina.dias.length === 0 ? 1 : Math.max(...rutina.dias.map((d) => d.numero_dia)) + 1;
    try { setRutina(await agregarDia(rutina.id, next)); } catch (e: any) { setError(e?.message ?? T.rutinaDetalle.errors.addDay); }
  }
  async function onRemoveDay(diaId: number) {
    if (!rutina) return;
    if (!(await confirmar(T.rutinaDetalle.confirmDeleteDay))) return;
    try { setRutina(await eliminarDia(rutina.id, diaId)); } catch (e: any) { setError(e?.message ?? T.rutinaDetalle.errors.removeDay); }
  }
  async function onAddExercise(ejercicio: Ejercicio) {
    if (!rutina || !pickerDia) return;
    const next = pickerDia.ejercicios.length === 0 ? 1 : Math.max(...pickerDia.ejercicios.map((e) => e.orden)) + 1;
    try {
      setRutina(await agregarEjercicio(rutina.id, pickerDia.id, ejercicio.id, next));
      setPickerDia(null); setBusqueda('');
    } catch (e: any) { setError(e?.message ?? T.rutinaDetalle.errors.addExercise); }
  }
  async function onRemoveExercise(diaId: number, reId: number) {
    if (!rutina) return;
    try { setRutina(await eliminarEjercicio(rutina.id, diaId, reId)); } catch (e: any) { setError(e?.message ?? T.rutinaDetalle.errors.removeExercise); }
  }
  async function onOpenMenu(diaId: number, re: RutinaEjercicio) {
    const ej = ejById(re.ejercicio_id);
    setMenuEj({ diaId, re, ej }); setMenuRecord(null); setMenuLoading(true);
    try {
      if (user) {
        const rec = await getRecord(user.id, re.ejercicio_id);
        setMenuRecord(rec.record_kg);
      }
    } catch { setMenuRecord(null); } finally { setMenuLoading(false); }
  }
  function onOpenEditObjetivos(diaId: number, re: RutinaEjercicio) {
    setEditando({ diaId, re });
    setEditSeries(re.series_objetivo != null ? String(re.series_objetivo) : '');
    setEditReps(re.repeticiones_objetivo != null ? String(re.repeticiones_objetivo) : '');
  }
  async function onSaveObjetivos() {
    if (!rutina || !editando) return;
    const s = editSeries.trim() === '' ? null : parseInt(editSeries, 10);
    const r = editReps.trim() === '' ? null : parseInt(editReps, 10);
    if ((s !== null && (isNaN(s) || s < 1)) || (r !== null && (isNaN(r) || r < 1))) return;
    setSavingEdit(true);
    try {
      setRutina(await actualizarObjetivosEjercicio(rutina.id, editando.diaId, editando.re.id, s, r));
      setEditando(null);
    } catch (e: any) { setError(e?.message ?? T.rutinaDetalle.errors.saveObjectives); }
    finally { setSavingEdit(false); }
  }
  async function onDeleteRoutine() {
    if (!rutina) return;
    if (!(await confirmar(T.rutinaDetalle.confirmDeleteRoutine(rutina.nombre)))) return;
    try { await eliminarRutina(rutina.id); navigation.goBack(); } catch (e: any) { setError(e?.message ?? T.rutinaDetalle.errors.deleteRoutine); }
  }
  function onMenuRegistrar() {
    if (!menuEj?.ej) return;
    const { id, nombre } = menuEj.ej;
    setMenuEj(null);
    navigation.navigate('RegistrarSerie', { ejercicioId: id, ejercicioNombre: nombre });
  }
  function onMenuProgreso() {
    if (!menuEj?.ej) return;
    const { id, nombre } = menuEj.ej;
    setMenuEj(null);
    navigation.navigate('ProgresoEjercicio', { ejercicioId: id, ejercicioNombre: nombre });
  }
  function onMenuObjetivos() {
    if (!menuEj) return;
    const { diaId, re } = menuEj;
    setMenuEj(null);
    onOpenEditObjetivos(diaId, re);
  }

  if (loading) return (<View style={styles.center}><ActivityIndicator size="large" color="#1e40af" /></View>);
  if (error) return (<View style={styles.center}><Text style={styles.err}>{error}</Text></View>);
  if (!rutina) return (<View style={styles.center}><Text>{T.rutinaDetalle.errors.loadFailed}</Text></View>);

  return (
    <>
      <FlatList
        data={rutina.dias}
        keyExtractor={(d) => String(d.id)}
        contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
        ListHeaderComponent={<Text style={styles.rutinaNombre}>{rutina.nombre}</Text>}
        ListEmptyComponent={<Text style={styles.vacio}>{T.rutinaDetalle.emptyDay}</Text>}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        renderItem={({ item: dia }) => (
          <View style={styles.diaCard}>
            <View style={styles.diaHeader}>
              <Text style={styles.diaTitulo}>{T.rutinaDetalle.dayTitle(dia.numero_dia)}</Text>
              <TouchableOpacity onPress={() => onRemoveDay(dia.id)}><Text style={styles.removeX}>✕</Text></TouchableOpacity>
            </View>
            {dia.ejercicios.length === 0 ? (
              <Text style={styles.sinEj}>{T.rutinaDetalle.emptyDay}</Text>
            ) : dia.ejercicios.map((re) => {
              const ej = ejById(re.ejercicio_id);
              const obj = T.rutinaDetalle.objectivesSummary(re.series_objetivo, re.repeticiones_objetivo);
              return (
                <View key={re.id} style={styles.ejRow}>
                  <TouchableOpacity style={{ flex: 1 }} onPress={() => onOpenMenu(dia.id, re)}>
                    <Text style={styles.ejNombre}>{ej?.nombre ?? T.rutinaDetalle.exerciseFallback(re.ejercicio_id)}</Text>
                    <Text style={styles.ejGrupo}>{ej?.grupo_muscular ?? ''}{obj ? ` · ${obj}` : ''}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => onRemoveExercise(dia.id, re.id)}><Text style={styles.removeX}>✕</Text></TouchableOpacity>
                </View>
              );
            })}
            <TouchableOpacity style={styles.addEjBtn} onPress={() => { setPickerDia(dia); setBusqueda(''); }}>
              <Text style={styles.addEjBtnText}>{T.rutinaDetalle.addExercise}</Text>
            </TouchableOpacity>
          </View>
        )}
        ListFooterComponent={
          <View style={{ marginTop: 20 }}>
            <TouchableOpacity style={styles.addDayBtn} onPress={onAddDay}><Text style={styles.addDayBtnText}>{T.rutinaDetalle.addDay}</Text></TouchableOpacity>
            <TouchableOpacity style={styles.deleteBtn} onPress={onDeleteRoutine}><Text style={styles.deleteBtnText}>{T.rutinaDetalle.deleteRoutine}</Text></TouchableOpacity>
          </View>
        }
      />
      <Modal visible={pickerDia !== null} animationType="slide" onRequestClose={() => setPickerDia(null)}>
        <View style={{ flex: 1, backgroundColor: '#fff' }}>
          <View style={styles.pickerHeader}>
            <Text style={styles.pickerTitle}>{pickerDia ? T.rutinaDetalle.picker.title(pickerDia.numero_dia) : ''}</Text>
            <TouchableOpacity onPress={() => setPickerDia(null)}><Text style={styles.pickerClose}>{T.common.close}</Text></TouchableOpacity>
          </View>
          <TextInput style={styles.pickerSearch} placeholder={T.rutinaDetalle.picker.search} value={busqueda} onChangeText={setBusqueda} autoCapitalize="none" />
          <FlatList
            data={catalogo.filter((e) => e.nombre.toLowerCase().includes(busqueda.toLowerCase()) || e.grupo_muscular.toLowerCase().includes(busqueda.toLowerCase()))}
            keyExtractor={(e) => String(e.id)}
            contentContainerStyle={{ padding: 16 }}
            ItemSeparatorComponent={() => <View style={{ height: 6 }} />}
            renderItem={({ item: ej }) => (
              <TouchableOpacity style={styles.pickerItem} onPress={() => onAddExercise(ej)}>
                <Text style={styles.ejNombre}>{ej.nombre}</Text>
                <Text style={styles.ejGrupo}>{ej.grupo_muscular}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      </Modal>
      <Modal visible={menuEj !== null} transparent animationType="fade" onRequestClose={() => setMenuEj(null)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalContent}>
            <Text style={styles.menuTitle}>{menuEj?.ej?.nombre ?? ''}</Text>
            <Text style={styles.modalSub}>{menuEj?.ej?.grupo_muscular ?? ''}</Text>
            <View style={styles.recordBox}>
              <Text style={styles.recordLabel}>{T.rutinaDetalle.menu.record}</Text>
              <Text style={styles.recordValue}>{menuLoading ? '...' : menuRecord != null ? T.rutinaDetalle.recordKg(menuRecord) : T.rutinaDetalle.menu.noRecords}</Text>
            </View>
            <TouchableOpacity style={styles.menuBtn} onPress={onMenuRegistrar}><Text style={styles.menuBtnText}>{T.rutinaDetalle.menu.registerSerie}</Text></TouchableOpacity>
            <TouchableOpacity style={styles.menuBtn} onPress={onMenuProgreso}><Text style={styles.menuBtnText}>{T.rutinaDetalle.menu.seeProgress}</Text></TouchableOpacity>
            <TouchableOpacity style={styles.menuBtn} onPress={onMenuObjetivos}><Text style={styles.menuBtnText}>{T.rutinaDetalle.menu.editObjectives}</Text></TouchableOpacity>
            <TouchableOpacity style={styles.cancelBtn} onPress={() => setMenuEj(null)}><Text style={styles.cancelBtnText}>{T.common.cancel}</Text></TouchableOpacity>
          </View>
        </View>
      </Modal>
      <Modal visible={editando !== null} transparent animationType="fade" onRequestClose={() => setEditando(null)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalContent}>
            <Text style={styles.menuTitle}>{T.rutinaDetalle.objectives.title}</Text>
            <Text style={styles.modalSub}>{editando ? ejById(editando.re.ejercicio_id)?.nombre ?? '' : ''}</Text>
            <Text style={styles.modalLabel}>{T.rutinaDetalle.objectives.seriesLabel}</Text>
            <TextInput style={styles.modalInput} placeholder={T.rutinaDetalle.objectives.seriesPlaceholder} keyboardType="number-pad" value={editSeries} onChangeText={setEditSeries} editable={!savingEdit} />
            <Text style={styles.modalLabel}>{T.rutinaDetalle.objectives.repsLabel}</Text>
            <TextInput style={styles.modalInput} placeholder={T.rutinaDetalle.objectives.repsPlaceholder} keyboardType="number-pad" value={editReps} onChangeText={setEditReps} editable={!savingEdit} />
            <View style={styles.modalActions}>
              <TouchableOpacity onPress={() => setEditando(null)} disabled={savingEdit}><Text style={styles.modalCancel}>{T.common.cancel}</Text></TouchableOpacity>
              <TouchableOpacity onPress={onSaveObjetivos} disabled={savingEdit}>
                {savingEdit ? <ActivityIndicator /> : <Text style={styles.modalOk}>{T.common.save}</Text>}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  err: { color: '#b91c1c', fontWeight: '600', textAlign: 'center', fontSize: 16 },
  rutinaNombre: { fontSize: 22, fontWeight: '700', color: '#111', marginBottom: 16 },
  vacio: { textAlign: 'center', color: '#888', marginTop: 20 },
  diaCard: { backgroundColor: '#fff', borderRadius: 12, padding: 16, borderLeftWidth: 4, borderLeftColor: '#1e40af' },
  diaHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  diaTitulo: { fontSize: 17, fontWeight: '700', color: '#111' },
  removeX: { color: '#b91c1c', fontSize: 18, fontWeight: '700', padding: 4 },
  sinEj: { color: '#999', fontStyle: 'italic', marginBottom: 10 },
  ejRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, borderTopWidth: 1, borderTopColor: '#f0f0f0' },
  ejNombre: { fontSize: 15, fontWeight: '600', color: '#111' },
  ejGrupo: { fontSize: 12, color: '#888', marginTop: 2 },
  addEjBtn: { marginTop: 10, paddingVertical: 10, alignItems: 'center', backgroundColor: '#eff6ff', borderRadius: 8 },
  addEjBtnText: { color: '#1e40af', fontWeight: '600', fontSize: 14 },
  addDayBtn: { backgroundColor: '#1e40af', paddingVertical: 14, borderRadius: 10, alignItems: 'center', marginBottom: 10 },
  addDayBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  deleteBtn: { paddingVertical: 12, alignItems: 'center' },
  deleteBtnText: { color: '#b91c1c', fontWeight: '600' },
  pickerHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: '#eee' },
  pickerTitle: { fontSize: 17, fontWeight: '700', color: '#111' },
  pickerClose: { color: '#1e40af', fontWeight: '600', fontSize: 15 },
  pickerSearch: { margin: 16, marginBottom: 0, borderWidth: 1, borderColor: '#ccc', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 10, fontSize: 15 },
  pickerItem: { paddingVertical: 12, paddingHorizontal: 8, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center', padding: 24 },
  modalContent: { backgroundColor: '#fff', borderRadius: 12, padding: 20, width: '100%', maxWidth: 400 },
  menuTitle: { fontSize: 20, fontWeight: '700', marginBottom: 4, color: '#111' },
  modalSub: { fontSize: 14, color: '#1e40af', marginBottom: 16, fontWeight: '600' },
  recordBox: { backgroundColor: '#eff6ff', borderRadius: 10, padding: 14, alignItems: 'center', marginBottom: 16 },
  recordLabel: { fontSize: 12, color: '#1e40af', fontWeight: '700', letterSpacing: 1 },
  recordValue: { fontSize: 24, fontWeight: '800', color: '#1e40af', marginTop: 2 },
  menuBtn: { paddingVertical: 14, paddingHorizontal: 16, backgroundColor: '#f5f5f5', borderRadius: 10, marginBottom: 8 },
  menuBtnText: { fontSize: 15, fontWeight: '600', color: '#111' },
  cancelBtn: { paddingVertical: 12, alignItems: 'center', marginTop: 4 },
  cancelBtnText: { color: '#666', fontSize: 15 },
  modalLabel: { fontSize: 13, color: '#666', marginBottom: 4, marginTop: 8 },
  modalInput: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 10, fontSize: 16 },
  modalActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 20, marginTop: 20 },
  modalCancel: { color: '#666', fontSize: 16 },
  modalOk: { color: '#1e40af', fontWeight: '700', fontSize: 16 },
});
