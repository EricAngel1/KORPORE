/**
 * Punto de entrada principal de la aplicación.
 */

import { StatusBar } from 'expo-status-bar';
import LoginScreen from './src/screens/auth/LoginScreen';

export default function App() {
  return (
    <>
      <StatusBar style="light" />
      <LoginScreen />
    </>
  );
}
