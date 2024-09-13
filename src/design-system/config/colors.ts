const alphaChanel = {
  transparent: '00',
  '10': '1A',
  '20': '33',
  '30': '4D',
  '40': '66',
  '50': '80',
  '60': '99',
  '70': 'B3',
  '80': 'CC',
  '90': 'E6',
  '100': 'FF',
}

export const addAlphaToColor = (hex: string, alpha?: Alpha) => {
  return !!alpha ? hex + alphaChanel[alpha] : hex
}
export const themeColors = {
  transparent: 'transparent',
  brand: {
    primary:'#3479F6'
  },
  white: '#ffffff',
  black: '#000000',
  gray: {
    '10': '#111111',
    '20': '#262625',
    '30': '#333333',
    '90': '#525351',
    '100': '#67645E', // General Text
    '200': '#777775',
    '300': '#898888',
    '400': '#94908A',
    '500': '#C7C6C4',
    '600': '#D9D9D9',
    '700': '#EFF5FF',
    '800': '#F8F8F8',
    '900': '#F1F0ED', // Card n1
    '910': '#FAF9F6', // Card n1
    blue: {
      '0': '#020304',
      '10': '#121314',
      '20': '#222324',
      '30': '#323334',
      '200': '#C1C7CA',
      '800': '#f1f3f5',
      '900': '#F8FBFF',
    },
  },
  error: '#ff0000',
}

export const lightModeColors: ModeColor = {
  brand: {
    primary: {
     color: themeColors.brand.primary 
    }
  },
  body: {
    primary: {
      bg: themeColors.white,
      title: themeColors.gray[100],
      subtitle: themeColors.gray[100],
      text: themeColors.gray[100],
      icon: themeColors.gray[90],
      border: themeColors.gray[600],
    },
    secondary: {
      bg: themeColors.gray[900],
      title: themeColors.gray[200],
      subtitle: themeColors.gray[300],
      text: themeColors.gray[200],
      icon: themeColors.gray[500],
      border: themeColors.gray[300],
    },
    contrast: {
      bg: themeColors.black,
      title: themeColors.gray[900],
      subtitle: themeColors.gray[900],
      text: themeColors.gray[900],
      icon: themeColors.gray[900],
      border: themeColors.gray[100],
    },
  },
  btn: {
    primary: {
      bg: themeColors.gray[100],
      text: themeColors.white,
      border: themeColors.gray[100],
    },
    secondary: {
      bg: themeColors.white,
      text: themeColors.gray[100],
      border: themeColors.gray.blue[900],
    },
    disabled: {
      bg: themeColors.gray[400],
      text: themeColors.white,
      border: themeColors.gray[20],
    },
    outline: {
      bg: themeColors.transparent,
      text: themeColors.gray[100],
      border: themeColors.gray[100],
    },
    ghost: {
      bg: themeColors.transparent,
      text: themeColors.gray[100],
      border: themeColors.transparent,
    },
    link: {
      bg: themeColors.transparent,
      text: themeColors.gray[100],
      border: themeColors.transparent,
    },
    icon: {
      bg: themeColors.transparent,
      text: themeColors.gray[100],
      border: themeColors.transparent,
    },
  },
  field: {
    primary: {
      bg: themeColors.gray[800],
      text: themeColors.gray[500],
      border: themeColors.gray[800],
    },
    secondary: {
      bg: themeColors.white,
      text: themeColors.gray[100],
      border: themeColors.gray.blue[900],
    },

    ghost: {
      bg: themeColors.transparent,
      text: themeColors.gray[100],
      border: themeColors.transparent,
    },
  },
  tab: {
    primary: {
      bg: themeColors.white,
      text: themeColors.gray[700],
      border: themeColors.white,
    },
    secondary: {
      bg: themeColors.gray.blue[900],
      text: themeColors.gray[700],
      border: themeColors.gray[700],
    },
  },
}

export const darkModeColors: ModeColor = {
  brand: {
    primary: {
     color: '#3479F6' 
    }
  },
  body: {
    primary: {
      bg: themeColors.gray.blue[0],
      title: themeColors.gray[700],
      subtitle: themeColors.gray[700],
      text: themeColors.gray[800],
      icon: themeColors.gray[700],
    },
    secondary: {
      bg: themeColors.gray.blue[10],
      title: themeColors.gray[700],
      subtitle: themeColors.gray[700],
      text: themeColors.gray[800],
      icon: themeColors.gray[700],
    },
    contrast: {
      bg: themeColors.white,
      title: themeColors.gray[300],
      subtitle: themeColors.gray[300],
      text: themeColors.gray[300],
      icon: themeColors.gray[300],
      border: themeColors.gray[600],
    },
  },
  btn: {
    primary: { bg: themeColors.white, text: themeColors.gray[300], border: themeColors.white },
    secondary: {
      bg: themeColors.gray.blue[20],
      text: themeColors.gray.blue[200],
      border: themeColors.black,
    },
    outline: { bg: themeColors.transparent, text: themeColors.white, border: themeColors.white },
    disabled: {
      bg: themeColors.transparent,
      text: themeColors.white,
      border: themeColors.transparent,
    },
    ghost: {
      bg: themeColors.transparent,
      text: themeColors.white,
      border: themeColors.transparent,
    },
    link: { bg: themeColors.transparent, text: themeColors.white, border: themeColors.transparent },
    icon: {
      bg: themeColors.transparent,
      text: themeColors.white,
      border: themeColors.transparent,
    },
  },
  tab: {
    primary: {
      bg: themeColors.black,
      text: themeColors.white,
      border: themeColors.black,
    },
    secondary: {
      bg: themeColors.gray[30],
      text: themeColors.white,
      border: themeColors.gray[30],
    },
  },
}

export const switchColor = (colorScheme: 'dark' | 'light', color: Color): string => {
  const [category, subCategory, attribute] = color.split('_') as [
    CategoryColor,
    SubCategoryColor,
    Atributes,
  ]
  const modeColors = colorScheme === 'light' ? lightModeColors : darkModeColors
  const defaultColur = colorScheme === 'light' ? themeColors.white : themeColors.black

  const categoryColors = modeColors[category]
  if (!categoryColors) {
    return defaultColur
  }

  const subCategoryColors = categoryColors[subCategory]
  if (!subCategoryColors) {
    return defaultColur
  }

  const attributeColor = subCategoryColors[attribute]
  if (!attributeColor) {
    return defaultColur
  }

  return attributeColor
}
