import { StyleSheet } from 'react-native'
import { switchColor, themeColors } from './colors'

type ButtonVariant = 'Primary' | 'Secondary' | 'Outline' | 'Ghost' | 'Link'
type VariantStyle = {
  pressedStyle: {
    backgroundColor: ColorNames
    color?: ColorNames
    borderColor?: ColorNames
    borderWidth?: number
  }
  notPressedStyle: {
    backgroundColor: ColorNames
    color?: ColorNames
    borderColor?: ColorNames
    borderWidth?: number
  }
  disabledStyle: {
    backgroundColor: ColorNames
    color?: ColorNames
    borderColor?: ColorNames
    borderWidth?: number
  }
}

export const buttonVariants = (
  modo: 'light' | 'dark',
  variant: ButtonVariant
) => {
  const variants: { [key in ButtonVariant]: VariantStyle } = {
    Primary: {
      pressedStyle: {
        backgroundColor: switchColor(modo, 'btn_primary_bg'),
        color: switchColor(modo, 'btn_primary_text'),
      },
      notPressedStyle: {
        backgroundColor: switchColor(modo, 'btn_primary_bg'),
        color: switchColor(modo, 'btn_primary_text'),
      },
      disabledStyle: {
        backgroundColor: themeColors.black,
        color: themeColors.white,
      },
    },
    Secondary: {
      pressedStyle: {
        backgroundColor: switchColor(modo, 'btn_secondary_bg'),
        color: switchColor(modo, 'btn_secondary_text'),
      },
      notPressedStyle: {
        backgroundColor: switchColor(modo, 'btn_secondary_bg'),
        color: switchColor(modo, 'btn_secondary_text'),
      },
      disabledStyle: {
        backgroundColor: themeColors.black,
        color: themeColors.white,
      },
    },
    Outline: {
      pressedStyle: {
        backgroundColor: switchColor(modo, 'btn_outline_bg'),
        color: switchColor(modo, 'btn_outline_text'),
        borderColor: switchColor(modo, 'btn_outline_border'),
        borderWidth: StyleSheet.hairlineWidth,
      },
      notPressedStyle: {
        backgroundColor: switchColor(modo, 'btn_outline_bg'),
        color: switchColor(modo, 'btn_outline_text'),
        borderColor: switchColor(modo, 'btn_outline_border'),
        borderWidth: StyleSheet.hairlineWidth,
      },
      disabledStyle: {
        backgroundColor: 'transparent',
        borderColor: themeColors.black,
        borderWidth: StyleSheet.hairlineWidth,
        color: themeColors.white,
      },
    },
    Ghost: {
      pressedStyle: {
        backgroundColor: switchColor(modo, 'btn_ghost_bg'),
        color: switchColor(modo, 'btn_ghost_text'),
      },
      notPressedStyle: {
        backgroundColor: switchColor(modo, 'btn_ghost_bg'),
        color: switchColor(modo, 'btn_ghost_text'),
      },
      disabledStyle: {
        backgroundColor: themeColors.black,
        color: themeColors.white,
      },
    },
    Link: {
      pressedStyle: {
        backgroundColor: switchColor(modo, 'btn_link_bg'),
        color: switchColor(modo, 'btn_link_text'),
      },
      notPressedStyle: {
        backgroundColor: switchColor(modo, 'btn_link_bg'),
        color: switchColor(modo, 'btn_link_text'),
      },
      disabledStyle: {
        backgroundColor: 'transparent',
        color: themeColors.black,
      },
    },
  }

  return variants[variant]
}
