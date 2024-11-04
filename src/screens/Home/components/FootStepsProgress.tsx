import SemiCircleProgress from '@Evolui/components/animations/SemiCircleProgress'
import { Text, Absolute, Column, themeColors, Box } from '@Evolui/design-system'
import { useState } from 'react'

export const FootStepsProgress = () => {
  const [footstepsProgress, setFootstepsProgress] = useState({ current: 5710, goal: 10000 })
  return (
    <Column flex={1} height={'100%'} alignItems="center" style={{ gap: 4 }}>
      <Text.CaptionBold width={'100%'}>Passos</Text.CaptionBold>
      <Box>
        <SemiCircleProgress
          currentValue={footstepsProgress.current}
          maxValue={footstepsProgress.goal}
          size={136}
          strokeWidth={9}
          progressColor="#EB9F9F"
          backgroundColor="#F1F0ED"
        />
      </Box>
      <Absolute bottom={4}>
        <Text.BodyBold style={{ textAlign: 'center' }}>{footstepsProgress.current}</Text.BodyBold>
        <Text.SmallBold style={{ textAlign: 'center', color: themeColors.gray[500] }}>
          de {footstepsProgress.goal}
        </Text.SmallBold>
      </Absolute>
    </Column>
  )
}
