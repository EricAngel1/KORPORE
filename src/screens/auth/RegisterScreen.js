/**
 * Pantalla de registro de nueva cuenta.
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
import { Ionicons } from '@expo/vector-icons';
import Button from '../../components/ui/Button';
import FormField from '../../components/forms/FormField';
import { colors, spacing, typography } from '../../theme';

export default function RegisterScreen({
  onBack,
  onRegisterSuccess,
  onGoToLogin,
}) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [secondLastName, setSecondLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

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
          <View style={styles.header}>
            <Pressable
              onPress={onBack}
              accessibilityRole="button"
              accessibilityLabel="Volver"
              style={({ pressed }) => [
                styles.backButton,
                pressed && styles.pressed,
              ]}
            >
              <Ionicons
                name="chevron-back"
                size={26}
                color={colors.textPrimary}
              />
            </Pressable>
            <Text style={styles.title}>Crear cuenta</Text>
          </View>

          <View style={styles.form}>
            <FormField
              label="Nombre(s)"
              value={firstName}
              onChangeText={setFirstName}
              placeholder="Escribe tu nombre"
              autoComplete="given-name"
            />
            <FormField
              label="Primer apellido"
              value={lastName}
              onChangeText={setLastName}
              placeholder="Tu primer apellido"
              autoComplete="family-name"
            />
            <FormField
              label="Segundo apellido"
              value={secondLastName}
              onChangeText={setSecondLastName}
              placeholder="Opcional"
            />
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
              autoComplete="new-password"
            />
            <FormField
              label="Confirmar contraseña"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              placeholder="••••••••"
              secureTextEntry
              autoCapitalize="none"
              autoComplete="new-password"
            />
          </View>

          <Button
            title="Crear cuenta y continuar"
            variant="primary"
            onPress={onRegisterSuccess}
          />

          <Pressable
            onPress={onGoToLogin}
            accessibilityRole="link"
            style={({ pressed }) => [
              styles.loginLink,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.loginText}>
              ¿Ya tienes cuenta? Inicia sesión
            </Text>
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
    paddingHorizontal: spacing.screenPadding,
    paddingTop: spacing.xxxl,
    paddingBottom: spacing.xxl,
  },
  content: {
    width: '100%',
    gap: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: 40,
  },
  backButton: {
    paddingVertical: spacing.xs,
    paddingRight: spacing.xs,
  },
  title: {
    ...typography.title,
    color: colors.textPrimary,
    letterSpacing: -0.4,
  },
  form: {
    width: '100%',
    gap: spacing.md,
  },
  loginLink: {
    alignItems: 'center',
    paddingVertical: spacing.xs,
  },
  loginText: {
    ...typography.caption,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  pressed: {
    opacity: 0.7,
  },
});
