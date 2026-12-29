/**
 * Fila de sección reutilizable con título, descripción y acción secundaria.
 */

import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fontWeights, spacing, typography } from '../../theme';
import Button from './Button';

export default function SectionRow({
  title,
  subtitle,
  caption,
  actionLabel,
  onPressAction,
  onPressRow,
  showDivider = true,
}) {
  return (
    <View style={[styles.row, showDivider && styles.divider]}>
      <Pressable
        onPress={onPressRow}
        disabled={!onPressRow}
        style={({ pressed }) => [
          styles.info,
          pressed && onPressRow && styles.pressed,
        ]}
      >
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        {caption ? <Text style={styles.caption}>{caption}</Text> : null}
      </Pressable>

      {actionLabel ? (
        <Button
          title={actionLabel}
          variant="secondary"
          onPress={onPressAction}
          style={styles.actionButton}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    paddingVertical: spacing.lg,
    width: '100%',
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: colors.borderSubtle,
  },
  info: {
    flex: 1,
    gap: spacing.xs,
  },
  pressed: {
    opacity: 0.75,
  },
  title: {
    ...typography.body,
    fontWeight: fontWeights.semiBold,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.caption,
    color: colors.textPrimary,
  },
  caption: {
    ...typography.caption,
    fontSize: 12,
    lineHeight: 16,
    color: colors.textSecondary,
  },
  actionButton: {
    width: 'auto',
    minWidth: 96,
    paddingHorizontal: spacing.md,
  },
});
