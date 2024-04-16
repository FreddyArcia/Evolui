import { useArticlesControllerFindAll } from '@Evolui/api/query/articles/articles'
import { Button, Center, Text } from '@Evolui/design-system'
import { useCallback, useEffect, useScreenOptions, useState, useTranslation } from '@Evolui/hooks'
import { AppStore, appStoreAtom } from '@Evolui/store'

import { router } from 'expo-router'
import { useAtom } from 'jotai'
import { StyleSheet } from 'react-native'

export const HomeScreen = () => {
  const [isAppReady, setIsAppReady] = useState(false);
  const [appStore, setAppStore] = useAtom<AppStore | null>(appStoreAtom)
  const { t } = useTranslation()

  useScreenOptions({
    title: t('navigation.screen_titles.home'),
  })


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

  const navigateToSignIn = useCallback(() => {
    router.navigate('/sign-in')
  }, [])

  const navigateToBigForm = useCallback(() => {
    router.navigate('/big-form')
  }, [])

  const handleLogout = async () => {
    setAppStore({ ...appStore, user: null })
  }

  useEffect(() => {
    setIsAppReady(true);
  }, []);

  useEffect(()=>{
    if (!appStore?.user?.uid && isAppReady) {
      navigateToSignIn()
    }
  },[appStore, isAppReady])
  
  return (
    <Center flex={1} px={4}>
      <Text.H3Bold textAlign="center" style={{ marginBottom: 16 }}>
        {t('hello')} {appStore?.user?.person?.first_name} {appStore?.user?.person?.last_name}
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
