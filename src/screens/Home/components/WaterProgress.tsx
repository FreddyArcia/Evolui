import WaterConsumptionProgress from '@Evolui/components/animations/WaterConsumptionProgress'
import { Column, Row, Text, themeColors } from '@Evolui/design-system'
import { useState } from 'react'

export const WaterProgress = () => {
  const [waterProgress, setWaterProgress] = useState({ current: 1500, goal: 2000 })

  return (
    <Column flex={1} height={'100%'} style={{ gap: 16 }}>
      <Text.CaptionBold width={'100%'}>Água</Text.CaptionBold>
      <Row style={{ gap: 16 }} alignItems="center">
        <Column flex={1} maxWidth={44} height={58}>
          <WaterConsumptionProgress
            currentValue={waterProgress.current}
            maxValue={waterProgress.goal}
          />
        </Column>
        <Column flex={1} style={{ gap: 4 }}>
          <Text.BodyBold>
            {waterProgress.current} <Text.Small>ml</Text.Small>
          </Text.BodyBold>
          <Text.SmallBold style={{ color: themeColors.gray[500] }}>
            de {waterProgress.goal} ml
          </Text.SmallBold>
        </Column>
      </Row>
    </Column>
  )
}
