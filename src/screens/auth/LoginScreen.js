/**
 * Pantalla de inicio de sesión de la aplicación.
 */

import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Button from '../../components/ui/Button';
import FormField from '../../components/forms/FormField';
import { colors, fontWeights, spacing, typography } from '../../theme';

export default function LoginScreen({ onLoginSuccess, onGoToRegister }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <View style={styles.brandHeader}>
            <Text style={styles.brandTitle}>KORPORE</Text>
            <Text style={styles.screenTitle}>Iniciar sesión</Text>
            <Text style={styles.screenSubtitle}>
              Continúa con tu entrenamiento y alimentación.
            </Text>
          </View>

          <View style={styles.form}>
            <FormField
              label="Correo electrónico"
              value={email}
              onChangeText={setEmail}
              placeholder="nombre@ejemplo.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
            />
            <FormField
              label="Contraseña"
              value={password}
              onChangeText={setPassword}
              placeholder="••••••••"
              secureTextEntry
              autoCapitalize="none"
              autoComplete="password"
            />
          </View>

          <View style={styles.actions}>
            <Button title="Entrar" variant="primary" onPress={onLoginSuccess} />
            <Button
              title="¿Olvidaste tu contraseña?"
              variant="secondary"
              onPress={() => {}}
            />
          </View>

          <Text style={styles.dividerText}>o</Text>

          <Button
            title="Continuar con Google"
            variant="secondary"
            onPress={onLoginSuccess}
          />

          <Pressable
            onPress={onGoToRegister}
            accessibilityRole="link"
            style={({ pressed }) => [
              styles.registerLink,
              pressed && styles.linkPressed,
            ]}
          >
            <Text style={styles.registerText}>¿No tienes cuenta? Regístrate</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.screenPadding,
    paddingVertical: spacing.huge,
  },
  content: {
    width: '100%',
    gap: spacing.xl,
  },
  brandHeader: {
    alignItems: 'center',
    gap: spacing.sm,
  },
  brandTitle: {
    ...typography.title,
    color: colors.textPrimary,
    letterSpacing: -0.4,
    textAlign: 'center',
  },
  screenTitle: {
    ...typography.subtitle,
    fontWeight: fontWeights.regular,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  screenSubtitle: {
    ...typography.caption,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  form: {
    width: '100%',
    gap: spacing.lg,
  },
  actions: {
    width: '100%',
    gap: spacing.lg,
  },
  dividerText: {
    ...typography.caption,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  registerLink: {
    alignItems: 'center',
    paddingVertical: spacing.xs,
  },
  linkPressed: {
    opacity: 0.7,
  },
  registerText: {
    ...typography.caption,
    color: colors.textPrimary,
    textAlign: 'center',
  },
});
