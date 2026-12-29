/**
 * Barra de navegación inferior principal con cuatro secciones.
 */

import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radii, sizes, spacing, typography } from '../../theme';

const TABS = [
  { key: 'home', label: 'Inicio', icon: 'home-outline' },
  { key: 'routines', label: 'Rutinas', icon: 'barbell-outline' },
  { key: 'nutrition', label: 'Comidas', icon: 'restaurant-outline' },
  { key: 'profile', label: 'Perfil', icon: 'person-outline' },
];

export default function BottomTabBar({ activeTab, onSelectTab }) {
  return (
    <View style={styles.container}>
      {TABS.map((tab) => {
        const isActive = activeTab === tab.key;

        return (
          <Pressable
            key={tab.key}
            onPress={() => onSelectTab?.(tab.key)}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            style={({ pressed }) => [
              styles.tabItem,
              isActive && styles.tabItemActive,
              pressed && styles.tabPressed,
            ]}
          >
            <Ionicons
              name={tab.icon}
              size={22}
              color={colors.textPrimary}
            />
            <Text style={styles.tabLabel} numberOfLines={1}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: colors.surface,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderTopWidth: sizes.borderWidth,
    borderTopColor: colors.borderSubtle,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 72,
    height: sizes.buttonHeight,
    borderRadius: radii.lg,
    paddingHorizontal: spacing.sm,
    gap: 2,
  },
  tabItemActive: {
    backgroundColor: colors.secondary,
    borderWidth: sizes.borderWidth,
    borderColor: colors.border,
  },
  tabPressed: {
    opacity: 0.8,
  },
  tabLabel: {
    ...typography.caption,
    fontSize: 12,
    lineHeight: 16,
    color: colors.textPrimary,
  },
});
