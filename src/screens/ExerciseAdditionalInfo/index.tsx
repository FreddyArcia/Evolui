import { useColorScheme } from '@Evolui/contexts'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import React, { useState } from 'react'
import { LandingHeader } from '@Evolui/components'
import { Box, Text } from '@Evolui/design-system'
import { TabViewMolecule } from '@Evolui/components/molecules/tabView'
import { useExerciseHistory } from './hooks/useExerciseHistory'
import { HistoryModule, RegisterModule } from './components'

const tabViewData = [
  {
    title: 'Registo',
    content: <RegisterModule />,
  },
  {
    title: 'Histórico',
    content: <HistoryModule />,
  },
]

export const ExerciseAdditionalInfoScreen = () => {
  const { colorScheme } = useColorScheme()
  const [step, setStep] = useState(0) // 0 is the first item

  const { trainingData, itemActivated } = useExerciseHistory()

  return (
    <StandardView topColor="body_secondary_bg" useFlatList={true}>
      <Box style={{ gap: 24, overflow: 'hidden' }}>
        <LandingHeader
          title={<Text.H3Bold textAlign="center">{itemActivated.exercise?.alternative[0].title}</Text.H3Bold>}
        />
        <TabViewMolecule step={step} setStep={setStep} data={tabViewData} />
      </Box>
    </StandardView>
  )
}
