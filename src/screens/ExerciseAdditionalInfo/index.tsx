import { useColorScheme } from '@Evolui/contexts'
import { TrainingContext } from '@Evolui/contexts/TrainingContextProps'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import React, { useContext, useState } from 'react'
import { LandingHeader } from '@Evolui/components'
import { Box, Spacer, Text, switchColor } from '@Evolui/design-system'
import { Cta } from './components/Cta'
import { TabViewMolecule } from '@Evolui/components/molecules/tabView'
import { HistoryModule, RegisterModule } from './components'

const TBDATA = [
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
  const { trainingData } = useContext(TrainingContext)

  return (
    <StandardView cta={step === 0 && <Cta />} topColor="body_primary_bg" useFlatList={true}>
      <Box backgroundColor={switchColor(colorScheme, 'body_primary_bg')}>
        <LandingHeader
          title={<Text.H2Bold textAlign="center">{trainingData.generalData?.title}</Text.H2Bold>}
        />
        <Spacer y={24} />
        <TabViewMolecule step={step} setStep={setStep} data={TBDATA} />
      </Box>
    </StandardView>
  )
}
