import React, { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthProvider, useAuth } from './src/auth/AuthContext';
import { scheduleMonthlyReminder } from './src/notifications/mediciones';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import HomeScreen from './src/screens/HomeScreen';
import CatalogoScreen from './src/screens/CatalogoScreen';
import EjercicioDetalleScreen from './src/screens/EjercicioDetalleScreen';
import RutinasListScreen from './src/screens/RutinasListScreen';
import RutinaDetalleScreen from './src/screens/RutinaDetalleScreen';
import RegistrarSerieScreen from './src/screens/RegistrarSerieScreen';
import ProgresoEjercicioScreen from './src/screens/ProgresoEjercicioScreen';
import MedicionesScreen from './src/screens/MedicionesScreen';
import MedicionFormScreen from './src/screens/MedicionFormScreen';
import PerfilScreen from './src/screens/PerfilScreen';
import AsistenciaScreen from './src/screens/AsistenciaScreen';

const Stack = createNativeStackNavigator();

function RootNavigator() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <Stack.Navigator>
      {user ? (
        <>
          <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Inicio' }} />
          <Stack.Screen name="Catalogo" component={CatalogoScreen} options={{ title: 'Ejercicios' }} />
          <Stack.Screen name="EjercicioDetalle" component={EjercicioDetalleScreen} options={{ title: 'Detalle' }} />
          <Stack.Screen name="RutinasList" component={RutinasListScreen} options={{ title: 'Mis rutinas' }} />
          <Stack.Screen name="RutinaDetalle" component={RutinaDetalleScreen} options={{ title: 'Rutina' }} />
          <Stack.Screen name="RegistrarSerie" component={RegistrarSerieScreen} options={{ title: 'Registrar serie' }} />
          <Stack.Screen name="ProgresoEjercicio" component={ProgresoEjercicioScreen} options={{ title: 'Progreso' }} />
          <Stack.Screen name="Mediciones" component={MedicionesScreen} options={{ title: 'Mediciones' }} />
          <Stack.Screen name="MedicionForm" component={MedicionFormScreen} options={{ title: 'Nueva medición' }} />
          <Stack.Screen name="Perfil" component={PerfilScreen} options={{ title: 'Mi perfil' }} />
          <Stack.Screen name="Asistencia" component={AsistenciaScreen} options={{ title: 'Asistencia' }} />
        </>
      ) : (
        <>
          <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Register" component={RegisterScreen} options={{ title: 'Crear cuenta' }} />
        </>
      )}
    </Stack.Navigator>
  );
}

export default function App() {
  useEffect(() => {
    // Programa el recordatorio mensual al arrancar
    scheduleMonthlyReminder();
  }, []);

  return (
    <AuthProvider>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </AuthProvider>
  );
}
