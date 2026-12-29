/**
 * Fila de resumen de consumo frente a meta nutricional.
 */

import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../../theme';

export default function MacroRow({ label, value }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderSubtle,
    width: '100%',
  },
  label: {
    ...typography.caption,
    color: colors.textPrimary,
  },
  value: {
    ...typography.caption,
    color: colors.textPrimary,
    textAlign: 'right',
  },
});
