import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Alert,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { listarRutinas, crearRutina, eliminarRutina } from '../db/rutinas';
import { Rutina } from '../types';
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

export default function RutinasListScreen({ navigation }: any) {
  const { user } = useAuth();
  const [rutinas, setRutinas] = useState<Rutina[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [nombre, setNombre] = useState('');
  const [saving, setSaving] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);

  const cargar = useCallback(async () => {
    if (!user) return;
    try {
      const data = await listarRutinas(user.id);
      setRutinas(data);
      setError(null);
    } catch (e: any) {
      setError(e?.message ?? T.rutinasList.errors.loadFailed);
    }
  }, [user]);

  useFocusEffect(useCallback(() => { cargar(); }, [cargar]));

  async function onCreate() {
    if (!user) return;
    if (nombre.trim().length < 3) {
      setModalError(T.rutinasList.errors.nameTooShort);
      return;
    }
    setSaving(true);
    setModalError(null);
    try {
      const nueva = await crearRutina(user.id, nombre.trim());
      setModalVisible(false);
      setNombre('');
      navigation.navigate('RutinaDetalle', { rutinaId: nueva.id });
    } catch (e: any) {
      setModalError(e?.message ?? T.rutinasList.errors.createFailed);
    } finally {
      setSaving(false);
    }
  }

  async function onDelete(r: Rutina) {
    const ok = await confirmar(T.rutinasList.confirmDelete(r.nombre));
    if (!ok) return;
    try {
      await eliminarRutina(r.id);
      await cargar();
    } catch (e: any) {
      setError(e?.message ?? T.rutinasList.errors.deleteFailed);
    }
  }

  if (error) return (<View style={styles.center}><Text style={styles.err}>{error}</Text></View>);
  if (!rutinas) return (<View style={styles.center}><ActivityIndicator size="large" color="#1e40af" /></View>);

  return (
    <View style={{ flex: 1, backgroundColor: '#f5f5f5' }}>
      <FlatList
        data={rutinas}
        keyExtractor={(r) => String(r.id)}
        contentContainerStyle={{ padding: 16 }}
        ListEmptyComponent={<Text style={styles.vacio}>{T.rutinasList.empty}</Text>}
        ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            onPress={() => navigation.navigate('RutinaDetalle', { rutinaId: item.id })}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.itemTitle}>{item.nombre}</Text>
              <Text style={styles.itemSub}>{T.rutinasList.dayCount(item.dias.length)}</Text>
            </View>
            <TouchableOpacity onPress={() => onDelete(item)} style={{ padding: 8 }}>
              <Text style={styles.deleteX}>✕</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        )}
      />
      <TouchableOpacity style={styles.fab} onPress={() => setModalVisible(true)}>
        <Text style={styles.fabText}>{T.rutinasList.fab}</Text>
      </TouchableOpacity>
      <Modal visible={modalVisible} transparent animationType="fade" onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{T.rutinasList.modalTitle}</Text>
            <TextInput
              style={styles.modalInput}
              placeholder={T.rutinasList.namePlaceholder}
              value={nombre}
              onChangeText={setNombre}
              editable={!saving}
              autoFocus
            />
            {modalError && <Text style={styles.modalError}>{modalError}</Text>}
            <View style={styles.modalActions}>
              <TouchableOpacity
                onPress={() => { setModalVisible(false); setModalError(null); setNombre(''); }}
                disabled={saving}
              >
                <Text style={styles.modalCancel}>{T.common.cancel}</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={onCreate} disabled={saving}>
                {saving ? <ActivityIndicator /> : <Text style={styles.modalOk}>{T.rutinasList.create}</Text>}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  err: { color: '#b91c1c', fontWeight: '600', textAlign: 'center', fontSize: 16 },
  vacio: { textAlign: 'center', color: '#888', marginTop: 40, paddingHorizontal: 20 },
  item: { backgroundColor: '#fff', borderRadius: 10, padding: 16, flexDirection: 'row', alignItems: 'center', borderLeftWidth: 4, borderLeftColor: '#1e40af' },
  itemTitle: { fontSize: 17, fontWeight: '600', color: '#111' },
  itemSub: { fontSize: 13, color: '#888', marginTop: 4 },
  deleteX: { color: '#b91c1c', fontSize: 20, fontWeight: '700' },
  fab: { position: 'absolute', bottom: 20, right: 20, backgroundColor: '#1e40af', paddingVertical: 14, paddingHorizontal: 20, borderRadius: 30, elevation: 4 },
  fabText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center', padding: 24 },
  modalContent: { backgroundColor: '#fff', borderRadius: 12, padding: 20, width: '100%', maxWidth: 400 },
  modalTitle: { fontSize: 20, fontWeight: '700', marginBottom: 16, color: '#111' },
  modalInput: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 10, fontSize: 16, marginBottom: 12 },
  modalError: { color: '#b91c1c', backgroundColor: '#fee2e2', padding: 8, borderRadius: 6, marginBottom: 12, fontSize: 13 },
  modalActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 20, marginTop: 8 },
  modalCancel: { color: '#666', fontSize: 16 },
  modalOk: { color: '#1e40af', fontWeight: '700', fontSize: 16 },
});
