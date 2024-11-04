import { useColorScheme } from '@Evolui/contexts'
import { Button, Center, Spacer, Text } from '@Evolui/design-system'
import { useCallback, useScreenOptions } from '@Evolui/hooks'
import useInternetConnection from '@Evolui/hooks/useInternetConnection'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { useRouter } from 'expo-router'
import { useAtom } from 'jotai'
import { StyleSheet } from 'react-native'

export const ProfileScreen = () => {
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)
  const isConnected = useInternetConnection()

  const { push } = useRouter()
  useScreenOptions({
    title: 'Profile',
  })

  const { colorScheme } = useColorScheme()
  const navigateToEditProfile = useCallback(() => push('profile/edit-profile'), [push])


  return (
    <Center flex={1} px={4}>
      <Text.H1Bold textAlign="center">Profile screen</Text.H1Bold>
      <Text.H3Bold textAlign="center">MODO: <Text.H3Bold style={{color: isConnected ? '#00bb00' : '#bb0000' }} textAlign="center">{isConnected ? 'online': 'offline'}</Text.H3Bold></Text.H3Bold>
      <Spacer y={5}/>
      <Text.Body textAlign="center">Nome: {appStore?.user?.person?.first_name} {appStore?.user?.person?.last_name}</Text.Body>
      <Spacer y={8} />
      <Button onPress={navigateToEditProfile}>Editar mi perfil</Button>
    </Center>
  )
}

const styles = StyleSheet.create({
  logo: {
    height: 100,
    width: '100%',
  },
})
