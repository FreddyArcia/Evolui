type Alpha = 10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90
const alphaChanel = {
  '10': '1A',
  '20': '33',
  '30': '4D',
  '40': '66',
  '50': '80',
  '60': '99',
  '70': 'B3',
  '80': 'CC',
  '90': 'E6',
}

type CategoryColor = 'body' | 'btn'
type BodySubCategoryColor = 'primary'
type BtnSubCategoryColor = 'primary' | 'secondary' | 'outline' | 'ghost' | 'link'
type SubCategoryColor = BodySubCategoryColor | BtnSubCategoryColor
type Atributes = 'bg' | 'title' | 'subtitle' | 'text' | 'icon' | 'border'

type Color =
  | 'body_primary_bg'
  | 'body_primary_title'
  | 'body_primary_subtitle'
  | 'body_primary_text'
  | 'body_primary_icon'
  | 'body_secondary_bg'
  | 'body_secondary_title'
  | 'body_secondary_subtitle'
  | 'body_secondary_text'
  | 'body_secondary_icon'
  | 'btn_primary_bg'
  | 'btn_primary_text'
  | 'btn_primary_border'
  | 'btn_secondary_bg'
  | 'btn_secondary_text'
  | 'btn_secondary_border'
  | 'btn_outline_bg'
  | 'btn_outline_text'
  | 'btn_outline_border'
  | 'btn_ghost_bg'
  | 'btn_ghost_text'
  | 'btn_ghost_border'
  | 'btn_link_bg'
  | 'btn_link_text'
  | 'btn_link_border'

interface ModeColor {
  [Category: string]: {
    [SubCategory: string]: {
      [Atribute: string]: string
    }
  }
}

export const addAlphaToColor = (hex: string, alpha?: Alpha) => {
  return !!alpha ? hex + alphaChanel[alpha] : hex
}
export const themeColors = {
  transparent: 'transparent',
  white: '#ffffff',
  black: '#000000',
  gray: {
    '100': '#696868',
    '200': '#797878',
    '300': '#898888', // General Text
    '400': '#B3B3B3',
    '500': '#C9C9C9',
    '600': '#D9D9D9',
    '700': '#E9E9E9',
    '800': '#F2F2F2',
    '900': '#F7F7F7', // Card n1
    blue: {
      '10': '#121416',
      '20': '#222426',
      '200': '#C1C7CA',
      '800': '#f1f3f5',
      '900': '#f5f7f9',
    },
  },
  error: '#ff0000',
}

export const lightModeColors: ModeColor = {
  body: {
    primary: {
      bg: themeColors.white,
      title: themeColors.gray[300],
      subtitle: themeColors.gray[300],
      text: themeColors.gray[300],
      icon: themeColors.gray[300],
    },
    secondary: {
      bg: themeColors.gray[900],
      title: themeColors.gray[300],
      subtitle: themeColors.gray[300],
      text: themeColors.gray[300],
      icon: themeColors.gray[300],
    },
  },
  btn: {
    primary: {
      bg: themeColors.gray[300],
      text: themeColors.gray.blue[800],
      border: themeColors.black,
    },
    secondary: {
      bg: themeColors.gray.blue[800],
      text: themeColors.gray[300],
      border: themeColors.gray.blue[800],
    },
    outline: { bg: themeColors.transparent, text: themeColors.black, border: themeColors.black },
    ghost: {
      bg: themeColors.transparent,
      text: themeColors.black,
      border: themeColors.transparent,
    },
    link: { bg: themeColors.transparent, text: themeColors.black, border: themeColors.transparent },
  },
}

export const darkModeColors: ModeColor = {
  body: {
    primary: {
      bg: themeColors.black,
      title: themeColors.gray[700],
      subtitle: themeColors.gray[700],
      text: themeColors.gray[800],
      icon: themeColors.gray[700],
    },
    secondary: {
      bg: themeColors.gray[900], 
      title: themeColors.gray[600],
      subtitle: themeColors.gray[600],
      text: themeColors.gray[600],
      icon: themeColors.gray[600],
    },
  },
  btn: {
    primary: { bg: themeColors.white, text: themeColors.black, border: themeColors.black },
    secondary: {
      bg: themeColors.gray.blue[20],
      text: themeColors.gray.blue[200],
      border: themeColors.black,
    },
    outline: { bg: themeColors.transparent, text: themeColors.white, border: themeColors.white },
    ghost: {
      bg: themeColors.transparent,
      text: themeColors.white,
      border: themeColors.transparent,
    },
    link: { bg: themeColors.transparent, text: themeColors.white, border: themeColors.transparent },
  },
}

export const switchColor = (colorS: 'dark' | 'light', color: Color, text?: string): string => {
  const [category, subCategory, attribute] = color.split('_') as [
    CategoryColor,
    SubCategoryColor,
    Atributes,
  ]
  const modeColors = colorS === 'light' ? lightModeColors : darkModeColors
  const defaultColur = colorS === 'light' ? themeColors.white : themeColors.black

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
  if (text === 'PERRO') {
    console.log(colorS, color)
  }

  return attributeColor
}
