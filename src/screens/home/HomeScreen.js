/**
 * Pantalla principal de inicio y resumen diario.
 */

import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Button from '../../components/ui/Button';
import SectionRow from '../../components/ui/SectionRow';
import { colors, fontWeights, radii, spacing, typography } from '../../theme';

const WEEKLY_DAYS = [
  { key: 'lun', label: 'L', completed: true },
  { key: 'mar', label: 'M', completed: false },
  { key: 'mie', label: 'M', completed: true },
  { key: 'jue', label: 'J', completed: false },
  { key: 'vie', label: 'V', completed: false },
  { key: 'sab', label: 'S', completed: false },
  { key: 'dom', label: 'D', completed: false },
];

const MACROS = [
  { key: 'protein', label: 'Proteínas', value: '95 / 160 g' },
  { key: 'carbs', label: 'Carbohidratos', value: '190 / 335 g' },
  { key: 'fats', label: 'Grasas', value: '55 / 80 g' },
];

export default function HomeScreen({ onNavigateTab }) {
  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.content}>
        <Text style={styles.screenTitle}>Inicio</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tu semana de entrenamiento</Text>
          <Text style={styles.sectionSubtitle}>
            2 de 3 entrenamientos previstos
          </Text>

          <View style={styles.weekRow}>
            {WEEKLY_DAYS.map((day) => (
              <View key={day.key} style={styles.dayColumn}>
                <Text style={styles.dayLabel}>{day.label}</Text>
                <View
                  style={[
                    styles.dayBadge,
                    day.completed ? styles.dayCompleted : styles.dayPending,
                  ]}
                >
                  <Text
                    style={[
                      styles.dayStatusText,
                      day.completed
                        ? styles.dayStatusCompleted
                        : styles.dayStatusPending,
                    ]}
                  >
                    {day.completed ? '✓' : '–'}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        <Button
          title="Consultar progreso semanal"
          variant="secondary"
          onPress={() => onNavigateTab?.('profile')}
        />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tu próximo entrenamiento</Text>
          <SectionRow
            title="Torso A"
            subtitle="1 ejercicio · 3 series"
            actionLabel="Iniciar"
            onPressAction={() => onNavigateTab?.('routines')}
            onPressRow={() => onNavigateTab?.('routines')}
          />
        </View>

        <View style={styles.section}>
          <View style={styles.caloriesHeader}>
            <Text style={styles.caloriesTitle}>Alimentación de hoy</Text>
            <Text style={styles.caloriesValue}>1650 / 2700 kcal</Text>
          </View>

          <View style={styles.progressTrack}>
            <View style={styles.progressFill} />
          </View>

          <View style={styles.macrosRow}>
            {MACROS.map((macro) => (
              <View key={macro.key} style={styles.macroItem}>
                <Text style={styles.macroLabel}>{macro.label}</Text>
                <Text style={styles.macroValue}>{macro.value}</Text>
              </View>
            ))}
          </View>

          <Button
            title="Registrar comida"
            variant="secondary"
            onPress={() => onNavigateTab?.('nutrition')}
          />
        </View>

        <SectionRow
          title="Próxima comida"
          subtitle="Comida · 14:00"
          caption="Según tu plan semanal"
          actionLabel="Ver plan"
          onPressAction={() => onNavigateTab?.('nutrition')}
          showDivider={false}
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
    gap: spacing.xl,
  },
  screenTitle: {
    ...typography.title,
    color: colors.textPrimary,
    letterSpacing: -0.4,
  },
  section: {
    width: '100%',
    gap: spacing.sm,
  },
  sectionTitle: {
    ...typography.body,
    fontWeight: fontWeights.semiBold,
    color: colors.textPrimary,
  },
  sectionSubtitle: {
    ...typography.caption,
    color: colors.textPrimary,
  },
  weekRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  dayColumn: {
    alignItems: 'center',
    gap: spacing.xs,
    flex: 1,
  },
  dayLabel: {
    ...typography.caption,
    fontSize: 12,
    lineHeight: 16,
    color: colors.textPrimary,
  },
  dayBadge: {
    width: 24,
    height: 24,
    borderRadius: radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayCompleted: {
    backgroundColor: colors.primary,
  },
  dayPending: {
    backgroundColor: colors.secondary,
  },
  dayStatusText: {
    fontSize: 12,
    fontWeight: fontWeights.semiBold,
  },
  dayStatusCompleted: {
    color: colors.onPrimary,
  },
  dayStatusPending: {
    color: colors.textPrimary,
  },
  caloriesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  caloriesTitle: {
    ...typography.body,
    fontWeight: fontWeights.semiBold,
    color: colors.textPrimary,
  },
  caloriesValue: {
    ...typography.caption,
    color: colors.textPrimary,
  },
  progressTrack: {
    width: '100%',
    height: 6,
    borderRadius: radii.full,
    backgroundColor: colors.secondary,
    overflow: 'hidden',
  },
  progressFill: {
    width: '61%',
    height: '100%',
    borderRadius: radii.full,
    backgroundColor: colors.primary,
  },
  macrosRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
    marginVertical: spacing.xs,
  },
  macroItem: {
    flex: 1,
    gap: spacing.xs,
  },
  macroLabel: {
    ...typography.caption,
    fontSize: 12,
    lineHeight: 16,
    color: colors.textSecondary,
  },
  macroValue: {
    ...typography.caption,
    color: colors.textPrimary,
  },
});
