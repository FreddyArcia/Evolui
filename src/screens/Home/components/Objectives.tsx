import LineProgress from '@Evolui/components/animations/LineProgress'
import { Box, Text, switchColor } from '@Evolui/design-system'
import { styles } from '../styles'
import { useColorScheme } from '@Evolui/contexts'

export const ObjectivesProgress = () => {
  const { colorScheme } = useColorScheme()
  return (
    <Box p={16} style={[styles(colorScheme).card, { minHeight: 125 }]}>
      <Text.CaptionBold flex={1} width={'100%'}>
        Objetivos
      </Text.CaptionBold>
      <Box flex={1} style={{ gap: 8 }}>
        <Text.BodyBold>40%</Text.BodyBold>
        <LineProgress
          currentValue={10}
          maxValue={100}
          strokeWidth={9}
          progressColor={switchColor(colorScheme, 'body_secondary_text')}
          backgroundColor={switchColor(colorScheme, 'body_secondary_bg')}
          borderRadius={6}
        />
      </Box>
    </Box>
  )
}
