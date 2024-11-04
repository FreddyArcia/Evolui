import { Version } from '@Evolui/components'
import { colorSchemesList } from '@Evolui/constants'
import { useColorScheme } from '@Evolui/contexts'
import { Spacer, Button, Center, Text, ScrollView } from '@Evolui/design-system'
import { useCallback, useScreenOptions, useTranslation } from '@Evolui/hooks'
import { signOut } from '@Evolui/store/auth'
import { noop } from '@Evolui/utils'

export const SettingsScreen = (): JSX.Element => {
  const { t } = useTranslation()
  const { setColorSchemeSetting, colorSchemeSetting } = useColorScheme()

  useScreenOptions({
    title: t('navigation.screen_titles.settings'),
  })

  const handleColorSchemeSettingChange = useCallback(
    (scheme: typeof colorSchemeSetting) => () => {
      setColorSchemeSetting(scheme)
    },
    [setColorSchemeSetting]
  )

  return (
    <ScrollView mt={4}>
      <Center flex={1}>
        <Text fontSize="2xl" bold mb={2}>
          {t('settings_screen.current_theme', { theme: colorSchemeSetting })}
        </Text>
        {colorSchemesList.map((scheme) => {
          const isSelected = scheme === colorSchemeSetting

          return (
            <Button.Primary size="lg" key={scheme} mb={2} onPress={handleColorSchemeSettingChange(scheme)}>
              {scheme + (isSelected ? ' - selected' : '')}
            </Button.Primary>
          )
        })}

        <Button.Secondary mt={8} size="lg" onPress={signOut}>
          {t('settings_screen.sign_out')}
        </Button.Secondary>
        <Spacer y={10} />
        <Version onPress={noop} />
      </Center>
    </ScrollView>
  )
}
