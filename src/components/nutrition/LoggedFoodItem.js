/**
 * Elemento de lista para un alimento registrado en el diario de comidas.
 */

import { StyleSheet, Text, View } from 'react-native';
import { colors, fontWeights, spacing, typography } from '../../theme';

export default function LoggedFoodItem({ title, schedule, nutrients }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.schedule}>{schedule}</Text>
      <Text style={styles.nutrients}>{nutrients}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    gap: spacing.xs,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderSubtle,
  },
  title: {
    ...typography.body,
    fontWeight: fontWeights.semiBold,
    color: colors.textPrimary,
  },
  schedule: {
    ...typography.caption,
    color: colors.textPrimary,
  },
  nutrients: {
    ...typography.caption,
    fontSize: 12,
    lineHeight: 16,
    color: colors.textSecondary,
  },
});
