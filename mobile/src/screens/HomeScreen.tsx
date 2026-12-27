import React, { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useAuth } from '../auth/AuthContext';
import { listarMediciones } from '../db/mediciones';
import { calcularImc } from '../utils/imc';
import { T } from '../texts';

export default function HomeScreen({ navigation }: any) {
  const { user, logout } = useAuth();
  const [ultimoPeso, setUltimoPeso] = useState<number | null>(null);
  const [daysSinceMed, setDaysSinceMed] = useState<number | null>(null);

  useFocusEffect(useCallback(() => {
    (async () => {
      if (!user) return;
      try {
        const meds = await listarMediciones(user.id);
        if (meds.length === 0) {
          setDaysSinceMed(-1);
          setUltimoPeso(user.peso_kg ?? null);
        } else {
          setUltimoPeso(meds[0].peso_kg ?? user.peso_kg ?? null);
          const last = new Date(meds[0].fecha + 'T00:00:00');
          const today = new Date(); today.setHours(0, 0, 0, 0);
          setDaysSinceMed(Math.floor((today.getTime() - last.getTime()) / 86400000));
        }
      } catch {
        setUltimoPeso(user.peso_kg ?? null);
      }
    })();
  }, [user]));

  const imc = calcularImc(ultimoPeso, user?.altura_cm ?? null);
  const showBannerNever = daysSinceMed === -1;
  const showBannerOld = daysSinceMed !== null && daysSinceMed > 30;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#f5f5f5' }} contentContainerStyle={{ padding: 24 }}>
      <Text style={styles.hi}>{T.home.greeting(user?.username ?? '')}</Text>
      <Text style={styles.sub}>{T.home.subtitle}</Text>
      {showBannerNever && (
        <TouchableOpacity style={styles.banner} onPress={() => navigation.navigate('Mediciones')}>
          <Text style={styles.bannerText}>{T.home.bannerNever}</Text>
        </TouchableOpacity>
      )}
      {showBannerOld && (
        <TouchableOpacity style={styles.banner} onPress={() => navigation.navigate('Mediciones')}>
          <Text style={styles.bannerText}>{T.home.bannerOld(daysSinceMed!)}</Text>
        </TouchableOpacity>
      )}
      {imc && (
        <View style={styles.imcCard}>
          <View style={{ flex: 1 }}>
            <Text style={styles.imcLabel}>{T.home.imcLabel}</Text>
            <Text style={[styles.imcValor, { color: imc.color }]}>{imc.valor} · {imc.categoria}</Text>
            {ultimoPeso != null && <Text style={styles.imcPeso}>{T.home.imcWeight(ultimoPeso)}</Text>}
          </View>
          <TouchableOpacity style={styles.imcBtn} onPress={() => navigation.navigate('Mediciones')}>
            <Text style={styles.imcBtnText}>{T.home.imcSee}</Text>
          </TouchableOpacity>
        </View>
      )}
      <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Catalogo')}>
        <Text style={styles.cardTitle}>{T.home.cards.catalogo.title}</Text>
        <Text style={styles.cardSub}>{T.home.cards.catalogo.sub}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('RutinasList')}>
        <Text style={styles.cardTitle}>{T.home.cards.rutinas.title}</Text>
        <Text style={styles.cardSub}>{T.home.cards.rutinas.sub}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Catalogo', { mode: 'registrar' })}>
        <Text style={styles.cardTitle}>{T.home.cards.registrar.title}</Text>
        <Text style={styles.cardSub}>{T.home.cards.registrar.sub}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Mediciones')}>
        <Text style={styles.cardTitle}>{T.home.cards.mediciones.title}</Text>
        <Text style={styles.cardSub}>{T.home.cards.mediciones.sub}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Asistencia')}>
        <Text style={styles.cardTitle}>{T.home.cards.asistencia.title}</Text>
        <Text style={styles.cardSub}>{T.home.cards.asistencia.sub}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Perfil')}>
        <Text style={styles.cardTitle}>{T.home.cards.perfil.title}</Text>
        <Text style={styles.cardSub}>{T.home.cards.perfil.sub}</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={logout} style={styles.logout}>
        <Text style={styles.logoutText}>{T.home.logout}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  hi: { fontSize: 24, fontWeight: 'bold', marginTop: 16, color: '#111' },
  sub: { fontSize: 14, color: '#666', marginBottom: 20 },
  banner: { backgroundColor: '#fef3c7', borderRadius: 10, padding: 14, marginBottom: 12, borderLeftWidth: 4, borderLeftColor: '#f59e0b' },
  bannerText: { fontSize: 14, color: '#92400e', fontWeight: '600' },
  imcCard: { backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 16, flexDirection: 'row', alignItems: 'center', borderLeftWidth: 4, borderLeftColor: '#1e40af' },
  imcLabel: { fontSize: 11, fontWeight: '700', letterSpacing: 1, color: '#666' },
  imcValor: { fontSize: 20, fontWeight: '800', marginTop: 4 },
  imcPeso: { fontSize: 12, color: '#666', marginTop: 2 },
  imcBtn: { backgroundColor: '#1e40af', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8 },
  imcBtnText: { color: '#fff', fontWeight: '700', fontSize: 13 },
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 18, marginBottom: 12, borderLeftWidth: 4, borderLeftColor: '#1e40af' },
  cardTitle: { fontSize: 18, fontWeight: '600', color: '#111' },
  cardSub: { fontSize: 13, color: '#888', marginTop: 4 },
  logout: { marginTop: 20, padding: 14, alignItems: 'center' },
  logoutText: { color: '#b91c1c', fontWeight: '600' },
});
