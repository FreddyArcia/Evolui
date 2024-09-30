import { LandingHeader } from '@Evolui/components'
import { useColorScheme } from '@Evolui/contexts'
import { switchColor, Text } from '@Evolui/design-system'
import { StandardView } from '@Evolui/design-system/components/StandardView'

interface ProgramDetailsProps {
  program_uuid: string
}

export const ProgramDetailsView = ({ program_uuid }: ProgramDetailsProps) => {
  const { colorScheme } = useColorScheme()
  return (
    <StandardView
      topColor="body_secondary_bg"
      style={{ backgroundColor: switchColor(colorScheme, 'body_secondary_bg') }}
    >
      <LandingHeader title={<Text textAlign="center">Programs Details</Text>} />
      <Text textAlign="center">program_uuid: {program_uuid}</Text>
    </StandardView>
  )
}
