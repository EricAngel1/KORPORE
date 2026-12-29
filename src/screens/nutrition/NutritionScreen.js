/**
 * Pantalla principal de diario de comidas y seguimiento nutricional.
 */

import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Button from '../../components/ui/Button';
import SelectField from '../../components/forms/SelectField';
import MacroRow from '../../components/nutrition/MacroRow';
import LoggedFoodItem from '../../components/nutrition/LoggedFoodItem';
import { colors, fontWeights, spacing, typography } from '../../theme';

const DAILY_SUMMARY = [
  { key: 'calories', label: 'Calorías', value: '650 / 2700 kcal' },
  { key: 'protein', label: 'Proteínas', value: '45 / 160 g' },
  { key: 'carbs', label: 'Carbohidratos', value: '72 / 335 g' },
  { key: 'fats', label: 'Grasas', value: '20 / 80 g' },
];

const LOGGED_FOODS = [
  {
    id: 'pollo-arroz',
    title: 'Pollo con arroz · 1 porción',
    schedule: '14:00 · Comida',
    nutrients: '650 kcal · P 45 g · C 72 g · G 20 g',
  },
];

export default function NutritionScreen() {
  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.content}>
        <Text style={styles.screenTitle}>Comidas</Text>

        <Button
          title="+ Registrar comida"
          variant="secondary"
          onPress={() => {}}
        />

        <SelectField
          label="Fecha de consulta"
          value="02 nov 2026"
          onPress={() => {}}
        />

        <View style={styles.section}>
          <Text style={styles.groupLabel}>Consumido / meta diaria</Text>
          <View style={styles.summaryList}>
            {DAILY_SUMMARY.map((item) => (
              <MacroRow
                key={item.key}
                label={item.label}
                value={item.value}
              />
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Alimentos registrados</Text>
          {LOGGED_FOODS.map((food) => (
            <LoggedFoodItem
              key={food.id}
              title={food.title}
              schedule={food.schedule}
              nutrients={food.nutrients}
            />
          ))}
        </View>

        <View style={styles.footerActions}>
          <Button
            title="Planes semanales"
            variant="secondary"
            onPress={() => {}}
            style={styles.halfButton}
          />
          <Button
            title="Ver progreso"
            variant="secondary"
            onPress={() => {}}
            style={styles.halfButton}
          />
        </View>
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
  section: {
    width: '100%',
    gap: spacing.sm,
  },
  groupLabel: {
    ...typography.caption,
    color: colors.textPrimary,
  },
  summaryList: {
    width: '100%',
  },
  sectionTitle: {
    ...typography.body,
    fontWeight: fontWeights.semiBold,
    color: colors.textPrimary,
  },
  footerActions: {
    flexDirection: 'row',
    gap: spacing.md,
    width: '100%',
  },
  halfButton: {
    flex: 1,
    width: 'auto',
    paddingHorizontal: spacing.sm,
  },
});
