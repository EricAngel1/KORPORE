/**
 * Pantalla de listado de rutinas de entrenamiento.
 */

import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Button from '../../components/ui/Button';
import SectionRow from '../../components/ui/SectionRow';
import { colors, spacing, typography } from '../../theme';

const ROUTINES = [
  { id: 'torso-a', name: 'Torso A', summary: '1 ejercicio · 3 series' },
  { id: 'pierna-a', name: 'Pierna A', summary: '5 ejercicios · 15 series' },
];

export default function RoutinesScreen() {
  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.content}>
        <Text style={styles.screenTitle}>Rutinas</Text>

        <Button
          title="+ Crear rutina"
          variant="primary"
          onPress={() => {}}
        />

        <View style={styles.list}>
          {ROUTINES.map((routine) => (
            <SectionRow
              key={routine.id}
              title={routine.name}
              subtitle={routine.summary}
              actionLabel="Entrenar"
              onPressAction={() => {}}
              onPressRow={() => {}}
            />
          ))}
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
    gap: spacing.xl,
  },
  screenTitle: {
    ...typography.title,
    color: colors.textPrimary,
    letterSpacing: -0.4,
  },
  list: {
    width: '100%',
  },
});
