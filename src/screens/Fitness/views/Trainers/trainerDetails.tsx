import { LandingHeader } from '@Evolui/components'
import { useColorScheme } from '@Evolui/contexts'
import { switchColor, Text } from '@Evolui/design-system'
import { StandardView } from '@Evolui/design-system/components/StandardView'

interface TrainerDetailsProps {
  trainer_uuid: string
}

export const TrainerDetailsView = ({ trainer_uuid }: TrainerDetailsProps) => {
  const { colorScheme } = useColorScheme()
  return (
    <StandardView
      topColor="body_secondary_bg"
      style={{ backgroundColor: switchColor(colorScheme, 'body_secondary_bg') }}
    >
      <LandingHeader title={<Text textAlign="center">Nome da treinadora</Text>} />
      <Text textAlign="center">trainer_uuid: {trainer_uuid}</Text>
    </StandardView>
  )
}
