/**
 * Pantalla de perfil de usuario, metas, historial y cierre de sesión.
 */

import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Button from '../../components/ui/Button';
import SectionRow from '../../components/ui/SectionRow';
import { colors, fontWeights, radii, spacing, typography } from '../../theme';

export default function ProfileScreen({ onLogout }) {
  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.content}>
        <Text style={styles.screenTitle}>Perfil</Text>

        <View style={styles.accountRow}>
          <View style={styles.avatar} />
          <View style={styles.accountInfo}>
            <Text style={styles.userName}>Eric</Text>
            <Text style={styles.userGoal}>
              Ganancia muscular · 3 días por semana
            </Text>
          </View>
        </View>

        <View style={styles.group}>
          <Text style={styles.groupLabel}>Tu información</Text>
          <SectionRow
            title="Datos físicos"
            subtitle={'Edad, peso, estatura, sexo\ny actividad habitual'}
            actionLabel="Abrir"
            onPressAction={() => {}}
          />
          <SectionRow
            title="Metas y objetivos"
            subtitle={'Ganancia muscular\n2700 kcal al día'}
            actionLabel="Abrir"
            onPressAction={() => {}}
          />
        </View>

        <View style={styles.group}>
          <Text style={styles.groupLabel}>Historial y progreso</Text>
          <SectionRow
            title="Historial"
            subtitle={'Series y alimentos registrados\nen la fecha que elijas'}
            actionLabel="Abrir"
            onPressAction={() => {}}
          />
          <SectionRow
            title="Progreso"
            subtitle={'Pesos y repeticiones;\nconsumo frente a tus metas'}
            actionLabel="Abrir"
            onPressAction={() => {}}
          />
        </View>

        <View style={styles.summaryBox}>
          <Text style={styles.summaryTitle}>Semana · 26 oct – 01 nov</Text>
          <Text style={styles.summaryText}>
            {'3 entrenamientos completados de 3 previstos.\nConsulta el desglose en Progreso.'}
          </Text>
        </View>

        <Button
          title="Cerrar sesión"
          variant="secondary"
          onPress={onLogout}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingHorizontal: spacing.screenPadding,
    paddingTop: spacing.xxxl,
    paddingBottom: spacing.xxl,
  },
  content: {
    width: '100%',
    gap: spacing.lg,
  },
  screenTitle: {
    ...typography.title,
    color: colors.textPrimary,
    letterSpacing: -0.4,
  },
  accountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.sm,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: radii.full,
    backgroundColor: colors.secondary,
  },
  accountInfo: {
    flex: 1,
    gap: spacing.xs,
  },
  userName: {
    ...typography.subtitle,
    fontWeight: fontWeights.regular,
    color: colors.textPrimary,
  },
  userGoal: {
    ...typography.caption,
    color: colors.textPrimary,
  },
  group: {
    width: '100%',
  },
  groupLabel: {
    ...typography.caption,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  summaryBox: {
    width: '100%',
    gap: spacing.xs,
    paddingVertical: spacing.sm,
  },
  summaryTitle: {
    ...typography.body,
    fontWeight: fontWeights.semiBold,
    color: colors.textPrimary,
  },
  summaryText: {
    ...typography.caption,
    color: colors.textPrimary,
  },
});
