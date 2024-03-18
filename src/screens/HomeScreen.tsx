import { useArticlesControllerFindAll } from '@Evolui/api/query/articles/articles'
import { darkLogo, lightLogo } from '@Evolui/constants'
import { useColorScheme } from '@Evolui/contexts'
import { Button, Center, Text } from '@Evolui/design-system'
import { useCallback, useEffect, useScreenOptions, useTranslation } from '@Evolui/hooks'
import { AppStore, appStoreAtom } from '@Evolui/store'

import { router } from 'expo-router'
import { useAtom } from 'jotai'
import { Image, StyleSheet } from 'react-native'

export const HomeScreen = () => {
  const [appStore, setAppStore] = useAtom<AppStore | null>(appStoreAtom)

  const { t } = useTranslation()

  useScreenOptions({
    title: t('navigation.screen_titles.home'),
  })

  const { colorScheme } = useColorScheme()

  useArticlesControllerFindAll({ page: 1, pageSize: 10 })

  const navigateToDetails = useCallback(() => {
    router.navigate({
      pathname: 'home/details',
      params: { user: 'example@example.com' },
    })
  }, [])
  const navigateToBlog = useCallback(() => {
    router.navigate('/blog')
  }, [])

  const navigateToBigForm = useCallback(() => {
    router.navigate('/big-form')
  }, [])

  const handleLogout = async () => {
    setAppStore({ ...appStore, user: null })
  }
  useEffect(() => {
    if (!appStore?.user?.is_signed_in) {
      router.navigate('/sign-in')
    }
  }, [appStore])
  return (
    <Center flex={1} px={4}>
      <Image
        resizeMethod="resize"
        resizeMode="contain"
        source={colorScheme === 'light' ? lightLogo : darkLogo}
        style={styles.logo}
      />
      <Text.H3Bold textAlign="center" style={{ marginBottom: 16 }}>
        {t('hello')} {appStore?.user?.firstName} {appStore?.user?.lastName}
      </Text.H3Bold>
      <Text.Caption textAlign="center">{t('thanks')}</Text.Caption>
      <Text.Caption textAlign="center">{t('app_information')}</Text.Caption>
      <Button mt={4} onPress={navigateToDetails}>
        {t('home_screen.details')}
      </Button>

      <Button mt={4} onPress={navigateToBigForm}>
        {t('landing_screen.go_to_form')}
      </Button>
      <Button mt={4} onPress={navigateToBlog}>
        {t('landing_screen.go_to_blog')}
      </Button>
      <Button mt={4} onPress={handleLogout}>
        {t('landing_screen.logout_cta')}
      </Button>
    </Center>
  )
}

const styles = StyleSheet.create({
  logo: {
    height: 100,
    width: '100%',
  },
})
