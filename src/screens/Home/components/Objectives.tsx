import LineProgress from '@Evolui/components/animations/LineProgress'
import { Box, Text, switchColor } from '@Evolui/design-system'
import { styles } from '../styles'
import { useColorScheme } from '@Evolui/contexts'
import { useState } from 'react'

export const ObjectivesProgress = () => {
  const { colorScheme } = useColorScheme()
  const [objectivesProgress, setObjectiveProgress] = useState(40)
  return (
    <Box p={16} style={[styles(colorScheme).card, { minHeight: 125 }]}>
      <Text.CaptionBold flex={1} width={'100%'}>
        Objetivos
      </Text.CaptionBold>
      <Box flex={1} style={{ gap: 8 }}>
        <Text.BodyBold>{objectivesProgress}%</Text.BodyBold>
        <LineProgress
          currentValue={objectivesProgress}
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
