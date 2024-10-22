import { LandingHeader } from '@Evolui/components'
import { useColorScheme } from '@Evolui/contexts'
import { Box, Center, Loader, Text, switchColor } from '@Evolui/design-system'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import { ActivityIndicator, Dimensions } from 'react-native'

export const UpdatingData = () => {
  const { colorScheme } = useColorScheme()
  const { height } = Dimensions.get('window')

  return (
    <StandardView topColor="body_secondary_bg">
      <LandingHeader title={<Text textAlign="center"></Text>} />
      <Box style={{ height: height - 200 }} justifyContent="center" alignItems="center">
        <ActivityIndicator color={switchColor(colorScheme, 'brand_primary_color')} size={'large'} />
      </Box>
    </StandardView>
  )
}
