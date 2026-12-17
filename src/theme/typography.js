/**
 * Escala tipográfica y estilos de texto del tema.
 */

export const fontFamilies = {
  regular: undefined,
  semiBold: undefined,
  bold: undefined,
};

export const fontSizes = {
  display: 32,   // Indicador principal o encabezado destacado
  title: 24,     // Nombre de pantalla
  subtitle: 20,  // Encabezado de sección
  body: 16,      // Etiquetas, valores y texto de controles
  caption: 14,   // Fechas, aclaraciones y avisos
};

export const fontWeights = {
  regular: '400',
  semiBold: '600',
  bold: '700',
};

export const lineHeights = {
  display: 40,
  title: 32,
  subtitle: 28,
  body: 24,
  caption: 20,
};

export const typography = {
  display: {
    fontFamily: fontFamilies.bold,
    fontSize: fontSizes.display,
    fontWeight: fontWeights.bold,
    lineHeight: lineHeights.display,
  },
  title: {
    fontFamily: fontFamilies.semiBold,
    fontSize: fontSizes.title,
    fontWeight: fontWeights.semiBold,
    lineHeight: lineHeights.title,
  },
  subtitle: {
    fontFamily: fontFamilies.semiBold,
    fontSize: fontSizes.subtitle,
    fontWeight: fontWeights.semiBold,
    lineHeight: lineHeights.subtitle,
  },
  body: {
    fontFamily: fontFamilies.regular,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.regular,
    lineHeight: lineHeights.body,
  },
  caption: {
    fontFamily: fontFamilies.regular,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.regular,
    lineHeight: lineHeights.caption,
  },
};
