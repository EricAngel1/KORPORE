/**
 * Paleta de colores y tokens semánticos del tema oscuro.
 */

export const palette = {
  zinc950: '#0A0A0B',
  zinc900: '#161618',
  zinc800: '#27272A',
  zinc500: '#71717A',
  zinc400: '#A1A1AA',
  zinc200: '#E4E4E7',

  // Colores de estado
  red500: '#EF4444',
  green500: '#22C55E',
  amber500: '#F59E0B',
};

export const colors = {
  // Fondos y superficies
  background: palette.zinc950,       // Fondo general de pantallas
  surface: palette.zinc900,          // Tarjetas, campos de texto y barra inferior

  // Acciones
  primary: palette.zinc200,          // Fondo de acción principal
  onPrimary: palette.zinc950,        // Texto e íconos sobre acción principal
  secondary: palette.zinc800,        // Fondo de acción secundaria
  onSecondary: palette.zinc200,      // Texto e íconos sobre acción secundaria

  // Textos
  textPrimary: palette.zinc200,      // Texto principal
  textSecondary: palette.zinc400,    // Subtextos, etiquetas auxiliares y placeholders
  textDisabled: palette.zinc500,     // Texto en controles deshabilitados

  // Bordes y foco
  border: palette.zinc500,           // Borde de controles e inputs
  borderSubtle: palette.zinc800,     // Separadores y bordes sutiles
  focus: palette.zinc200,            // Contorno de foco visible

  // Estados
  error: palette.red500,
  success: palette.green500,
  warning: palette.amber500,
};
