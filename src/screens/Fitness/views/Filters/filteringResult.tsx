import { LandingHeader } from '@Evolui/components'
import { useColorScheme } from '@Evolui/contexts'
import { switchColor, Text } from '@Evolui/design-system'
import { StandardView } from '@Evolui/design-system/components/StandardView'

interface FilteringResultProps {
  filterData: {
    objetive: string
    style: string
    trainer: string
    place: string
  }
}

export const FilteringResult = ({ filterData }: FilteringResultProps) => {
  const { colorScheme } = useColorScheme()
  const { objetive, style, trainer, place } = filterData

  return (
    <StandardView
      topColor="body_secondary_bg"
      style={{ backgroundColor: switchColor(colorScheme, 'body_secondary_bg') }}
    >
      <LandingHeader title={<Text textAlign="center">Treina no ginásio</Text>} />
      <Text textAlign="center">objetive: {objetive}</Text>
      <Text textAlign="center">style: {style}</Text>
      <Text textAlign="center">trainer: {trainer}</Text>
      <Text textAlign="center">place: {place}</Text>
    </StandardView>
  )
}
