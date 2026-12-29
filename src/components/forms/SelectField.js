/**
 * Campo selector reutilizable con etiqueta persistente e ícono desplegable.
 */

import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radii, sizes, spacing, typography } from '../../theme';

export default function SelectField({ label, value, onPress }) {
  return (
    <View style={styles.container}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        style={({ pressed }) => [
          styles.field,
          pressed && styles.pressed,
        ]}
      >
        <Text style={styles.value} numberOfLines={1}>
          {value}
        </Text>
        <Ionicons
          name="chevron-down"
          size={20}
          color={colors.textPrimary}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    gap: spacing.sm,
  },
  label: {
    ...typography.caption,
    color: colors.textPrimary,
  },
  field: {
    height: sizes.inputHeight,
    backgroundColor: colors.surface,
    borderWidth: sizes.borderWidth,
    borderColor: colors.border,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  pressed: {
    opacity: 0.85,
  },
  value: {
    ...typography.body,
    color: colors.textPrimary,
    flex: 1,
  },
});
