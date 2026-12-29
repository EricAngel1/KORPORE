/**
 * Navegador principal entre pantallas de autenticación y secciones con barra inferior.
 */

import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import BottomTabBar from '../components/ui/BottomTabBar';
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import HomeScreen from '../screens/home/HomeScreen';
import RoutinesScreen from '../screens/routines/RoutinesScreen';
import NutritionScreen from '../screens/nutrition/NutritionScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import { colors } from '../theme';

export default function AppNavigator() {
  const [authScreen, setAuthScreen] = useState('login');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('home');

  const handleLogin = () => {
    setIsAuthenticated(true);
    setActiveTab('home');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setAuthScreen('login');
  };

  if (!isAuthenticated) {
    if (authScreen === 'register') {
      return (
        <RegisterScreen
          onBack={() => setAuthScreen('login')}
          onGoToLogin={() => setAuthScreen('login')}
          onRegisterSuccess={handleLogin}
        />
      );
    }

    return (
      <LoginScreen
        onLoginSuccess={handleLogin}
        onGoToRegister={() => setAuthScreen('register')}
      />
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.screenArea}>
        {activeTab === 'home' && <HomeScreen onNavigateTab={setActiveTab} />}
        {activeTab === 'routines' && <RoutinesScreen />}
        {activeTab === 'nutrition' && <NutritionScreen />}
        {activeTab === 'profile' && <ProfileScreen onLogout={handleLogout} />}
      </View>
      <BottomTabBar activeTab={activeTab} onSelectTab={setActiveTab} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  screenArea: {
    flex: 1,
  },
});
