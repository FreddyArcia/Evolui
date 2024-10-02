import { LandingHeader } from '@Evolui/components'
import { useColorScheme } from '@Evolui/contexts'
import { switchColor, Text } from '@Evolui/design-system'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import { useLocalSearchParams } from 'expo-router';

export const FiltersView = () => {
  const { view } = useLocalSearchParams()
  const { colorScheme } = useColorScheme()
  return (
    <StandardView
      topColor="body_secondary_bg"
      style={{ backgroundColor: switchColor(colorScheme, 'body_secondary_bg') }}
    >
      <LandingHeader title={<Text textAlign="center">Filtrar programas</Text>} />
      <Text textAlign="center">View: {view}</Text>
    </StandardView>
  )
}
