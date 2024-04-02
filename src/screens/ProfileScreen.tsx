import { darkLogo, lightLogo } from '@Evolui/constants'
import { useColorScheme } from '@Evolui/contexts'
import { Button, Center, Spacer, Text } from '@Evolui/design-system'
import { useCallback, useScreenOptions } from '@Evolui/hooks'
import { useRouter } from 'expo-router'
import { Image, StyleSheet } from 'react-native'

export const ProfileScreen = () => {
  const { push } = useRouter()
  useScreenOptions({
    title: 'Profile',
  })

  const { colorScheme } = useColorScheme()
  const navigateToEditProfile = useCallback(() => push('profile/edit-profile'), [push])


  return (
    <Center flex={1} px={4}>
      <Image
        resizeMethod="resize"
        resizeMode="contain"
        source={colorScheme === 'light' ? lightLogo : darkLogo}
        style={styles.logo}
      />
      <Text.H1Bold textAlign="center">Profile screen</Text.H1Bold>
      <Spacer y="8" />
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
