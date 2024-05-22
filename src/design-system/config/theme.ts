import type { Theme } from '@react-navigation/native'

import { addAlphaToColor, switchColor, themeColors } from './colors'

export const ProjectColors = {
  //CONFIG: Add your project specific colors here
  modalBackground: 'rgba(0, 0, 0, 0.5)',
}

export const fontSizes = {
  '2xs': 10,
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
  '4xl': 36,
  '5xl': 48,
  '6xl': 60,
  '7xl': 72,
  '8xl': 96,
  '9xl': 128,
} as const

export const scale = fontSizes.md

export const letterSpacings = {
  xs: '-0.05em',
  sm: '-0.025em',
  md: 0,
  lg: '0.025em',
  xl: '0.05em',
  '2xl': '0.1em',
} as const

export const lineHeights = {
  '2xs': '1em',
  xs: '1.125em',
  sm: '1.25em',
  md: '1.375em',
  lg: '1.5em',
  xl: '1.75em',
  '2xl': '2em',
  '3xl': '2.5em',
  '4xl': '3em',
  '5xl': '4em',
} as const

export const fontWeights = {
  hairline: '100',
  thin: '200',
  light: '300',
  normal: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
  extrabold: '800',
  black: '900',
} as const

export const fonts = {
  thin: 'Montserrat_200',
  light: 'Montserrat_300',
  regular: 'Montserrat_400',
  bold: 'Montserrat_600',
  black: 'Montserrat_900',
} as const

export const size = {
  '1/2': '50%',
  '1/3': '33.333%',
  '1/4': '25%',
  '1/5': '20%',
  '1/6': '16.666%',
  '1/7': '14.285%',
  '1/8': '12.5%',
  '1/9': '11.111%',
  '1/10': '10%',
  '1/11': '9.091%',
  '1/12': '8.333%',
  '2/3': '66.666%',
  '2/4': '50%',
  '2/5': '40%',
  '2/6': '33.333%',
  '2/7': '28.57%',
  '2/8': '25%',
  '2/9': '22.222%',
  '2/10': '20%',
  '2/11': '18.182%',
  '2/12': '16.666%',
  '3/4': '75%',
  '3/5': '60%',
  '3/6': '50%',
  '3/7': '42.857%',
  '3/8': '37.5%',
  '3/9': '33.333%',
  '3/10': '30%',
  '3/11': '27.273%',
  '3/12': '25%',
  '4/5': '80%',
  '4/6': '66.666%',
  '4/7': '57.14%',
  '4/8': '50%',
  '4/9': '44.444%',
  '4/10': '40%',
  '4/11': '36.364%',
  '4/12': '33.333%',
  '5/6': '83.333%',
  '5/7': '71.429%',
  '5/8': '62.5%',
  '5/9': '55.555%',
  '5/10': '50%',
  '5/11': '45.455%',
  '5/12': '41.666%',
  '6/7': '85.714%',
  '6/8': '75%',
  '6/9': '66.666%',
  '6/10': '60%',
  '6/11': '54.545%',
  '6/12': '50%',
  '7/8': '87.5%',
  '7/9': '77.777%',
  '7/10': '70%',
  '7/11': '63.636%',
  '7/12': '58.333%',
  '8/9': '88.888%',
  '8/10': '80%',
  '8/11': '72.727%',
  '8/12': '66.666%',
  '9/10': '90%',
  '9/11': '81.818%',
  '9/12': '75%',
  '10/11': '90.909%',
  '10/12': '83.333%',
  '11/12': '91.666%',
  full: '100%',
} as const;


export const breakpoints = {
  mobile: 0,
  tablet: 568,
  desktop: 1024,
}
// box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.10);

export const shadows = {
  '0': {
    shadowColor: addAlphaToColor(themeColors.black, 20),
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 0,
    elevation: 1,
  },
  '1': {
    shadowColor: addAlphaToColor(themeColors.black, 20),
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  '2': {
    shadowColor: addAlphaToColor(themeColors.black, 20),
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
  },
  '3': {
    shadowColor: addAlphaToColor(themeColors.black, 20),
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    elevation: 4,
  },
  '4': {
    shadowColor: addAlphaToColor(themeColors.black, 20),
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  '5': {
    shadowColor: addAlphaToColor(themeColors.black, 20),
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.27,
    shadowRadius: 4.65,
    elevation: 6,
  },
  '6': {
    shadowColor: addAlphaToColor(themeColors.black, 20),
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.29,
    shadowRadius: 4.65,
    elevation: 7,
  },
  '7': {
    shadowColor: addAlphaToColor(themeColors.black, 20),
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  '8': {
    shadowColor: addAlphaToColor(themeColors.black, 20),
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.32,
    shadowRadius: 5.46,
    elevation: 9,
  },
  '9': {
    shadowColor: addAlphaToColor(themeColors.black, 20),
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.34,
    shadowRadius: 6.27,
    elevation: 10,
  },
  none: {
    shadowColor: 'transparent',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  inputShadow: {
    shadowOffset: { width: 0, height: 2 },
    shadowColor: themeColors.black,
    shadowOpacity: 0.16,
    elevation: 3,
  },
}

export const _appTheme = {
  breakpoints,
  config: {
    useSystemColorMode: false,
    initialColorMode: 'light',
  },
  fonts,
  letterSpacings,
  fontSizes,
  lineHeights,
  fontWeights,
  size,
  shadows,
}

export const theme = {
  light: {
    ..._appTheme,
    colors: themeColors,
  },
  dark: {
    ..._appTheme,
    colors: themeColors,
  },
}

export const lightNavigationTheme: Theme = {
  colors: {
    background: switchColor('light', 'body_primary_bg'),
    border: 'transparent',
    card: switchColor('light', 'body_secondary_bg'),
    text: switchColor('light', 'body_secondary_text'),
    notification: switchColor('light', 'body_primary_bg'),
    primary: switchColor('light', 'body_secondary_text'),
  },
  dark: false,
}

export const darkNavigationTheme: Theme = {
  colors: {
    background: switchColor('dark', 'body_primary_bg'),
    border: 'transparent',
    card: switchColor('dark', 'body_secondary_bg'),
    text: switchColor('dark', 'body_primary_text'),
    notification: switchColor('dark', 'body_primary_bg'),
    primary: switchColor('dark', 'body_primary_text'),
  },
  dark: true,
}

export const navigationTheme = {
  light: lightNavigationTheme,
  dark: darkNavigationTheme,
}
