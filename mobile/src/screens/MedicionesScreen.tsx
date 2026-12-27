import React, { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { listarMediciones } from '../db/mediciones';
import { MedicionCorporal } from '../types';
import { useAuth } from '../auth/AuthContext';
import { calcularImc } from '../utils/imc';
import { T } from '../texts';

function fmt(iso: string): string {
  const [y, m, d] = iso.split('-');
  return `${parseInt(d, 10)} ${T.common.monthsShort[parseInt(m, 10) - 1]} ${y}`;
}

export default function MedicionesScreen({ navigation }: any) {
  const { user } = useAuth();
  const [mediciones, setMediciones] = useState<MedicionCorporal[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const cargar = useCallback(async () => {
    if (!user) return;
    try {
      setMediciones(await listarMediciones(user.id));
      setError(null);
    } catch (e: any) { setError(e?.message ?? T.mediciones.errorLoading); }
  }, [user]);

  useFocusEffect(useCallback(() => { cargar(); }, [cargar]));

  if (error) return (<View style={styles.center}><Text style={styles.err}>{error}</Text></View>);
  if (!mediciones) return (<View style={styles.center}><ActivityIndicator size="large" color="#1e40af" /></View>);

  const ultima = mediciones.length > 0 ? mediciones[0] : null;
  const pesoActual = ultima?.peso_kg ?? user?.peso_kg ?? null;
  const imc = calcularImc(pesoActual, user?.altura_cm ?? null);

  return (
    <View style={{ flex: 1, backgroundColor: '#f5f5f5' }}>
      <FlatList
        data={mediciones}
        keyExtractor={(m) => String(m.id)}
        contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
        ListHeaderComponent={
          <>
            {imc && (
              <View style={styles.imcCard}>
                <Text style={styles.imcLabel}>{T.mediciones.imcLabel}</Text>
                <Text style={[styles.imcValor, { color: imc.color }]}>{imc.valor}</Text>
                <Text style={[styles.imcCat, { color: imc.color }]}>{imc.categoria}</Text>
                {pesoActual != null && <Text style={styles.imcPeso}>{T.mediciones.currentWeight(pesoActual)}</Text>}
              </View>
            )}
            <Text style={styles.sectionTitle}>{T.mediciones.historyTitle}</Text>
          </>
        }
        ListEmptyComponent={<Text style={styles.vacio}>{T.mediciones.empty}</Text>}
        ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.itemFecha}>{fmt(item.fecha)}</Text>
            <View style={styles.itemRow}>
              {item.peso_kg != null && <Text style={styles.med}>{T.mediciones.itemFormats.weight(item.peso_kg)}</Text>}
              {item.brazo_cm != null && <Text style={styles.med}>{T.mediciones.itemFormats.arm(item.brazo_cm)}</Text>}
              {item.torso_cm != null && <Text style={styles.med}>{T.mediciones.itemFormats.torso(item.torso_cm)}</Text>}
              {item.cintura_cm != null && <Text style={styles.med}>{T.mediciones.itemFormats.waist(item.cintura_cm)}</Text>}
              {item.pierna_cm != null && <Text style={styles.med}>{T.mediciones.itemFormats.leg(item.pierna_cm)}</Text>}
            </View>
          </View>
        )}
      />
      <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('MedicionForm')}>
        <Text style={styles.fabText}>{T.mediciones.fab}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  err: { color: '#b91c1c', fontWeight: '600', textAlign: 'center', fontSize: 16 },
  imcCard: { backgroundColor: '#fff', borderRadius: 12, padding: 20, alignItems: 'center', marginBottom: 20, borderLeftWidth: 4, borderLeftColor: '#1e40af' },
  imcLabel: { fontSize: 12, fontWeight: '700', letterSpacing: 1, color: '#666' },
  imcValor: { fontSize: 44, fontWeight: '800', marginTop: 4 },
  imcCat: { fontSize: 14, fontWeight: '600', marginTop: 2 },
  imcPeso: { fontSize: 12, color: '#666', marginTop: 8 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#111', marginBottom: 10 },
  vacio: { textAlign: 'center', color: '#888', marginTop: 20 },
  item: { backgroundColor: '#fff', borderRadius: 10, padding: 14, borderLeftWidth: 3, borderLeftColor: '#1e40af' },
  itemFecha: { fontSize: 12, color: '#888', fontWeight: '600', marginBottom: 6 },
  itemRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  med: { fontSize: 14, color: '#111', fontWeight: '600' },
  fab: { position: 'absolute', bottom: 20, right: 20, backgroundColor: '#1e40af', paddingVertical: 14, paddingHorizontal: 20, borderRadius: 30, elevation: 4 },
  fabText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});
