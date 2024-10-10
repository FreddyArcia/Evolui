import { LandingHeader } from '@Evolui/components'
import { useColorScheme } from '@Evolui/contexts'
import { switchColor, Text } from '@Evolui/design-system'
import { StandardView } from '@Evolui/design-system/components/StandardView'

interface TrainersListViewProps {
  trainer_uuid: string
}
export const TrainersListView = ({ trainer_uuid }: TrainersListViewProps) => {
  const { colorScheme } = useColorScheme()
  return (
    <StandardView
      topColor="body_secondary_bg"
      style={{ backgroundColor: switchColor(colorScheme, 'body_secondary_bg') }}
    >
      <LandingHeader title={<Text textAlign="center">Treinadoras</Text>} />
    </StandardView>
  )
}
