import { darkLogo, lightLogo } from '@Evolui/constants'
import { useColorScheme } from '@Evolui/contexts'
import { Center, Text } from '@Evolui/design-system'
import { useScreenOptions } from '@Evolui/hooks'
import { Image, StyleSheet } from 'react-native'

export const CategoriesScreen = () => {
  useScreenOptions({
    title: 'Categories',
  })

  const { colorScheme } = useColorScheme()

  return (
    <Center flex={1} px={4}>
      <Image
        resizeMethod="resize"
        resizeMode="contain"
        source={colorScheme === 'light' ? lightLogo : darkLogo}
        style={styles.logo}
      />
      <Text.H1Bold textAlign="center">Categories screen</Text.H1Bold>
    </Center>
  )
}

const styles = StyleSheet.create({
  logo: {
    height: 100,
    width: '100%',
  },
})
