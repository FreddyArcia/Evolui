import { colorSchemesList } from '@app/constants'
import createGenericContext from '@app/utils/createGenericContext'

export type SettingColorSchemeName = (typeof colorSchemesList)[number]
export type ColorSchemeName = Exclude<SettingColorSchemeName, 'system'>

export type ColorSchemeContextType = {
  colorSchemeSetting: SettingColorSchemeName
  colorScheme: ColorSchemeName
  setColorSchemeSetting: (newColorScheme: SettingColorSchemeName) => void
}

export const [useColorScheme, ColorSchemeContextProvider] =
  createGenericContext<ColorSchemeContextType>('ColorSchemeContext')
