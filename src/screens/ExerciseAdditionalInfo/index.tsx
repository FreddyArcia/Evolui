import { TrainingContext, TrainingStorePlayer, useColorScheme } from '@Evolui/contexts'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import React, { useContext, useEffect, useState } from 'react'
import { LandingHeader } from '@Evolui/components'
import { Box, Text, switchColor } from '@Evolui/design-system'
import { TabViewMolecule } from '@Evolui/components/molecules/tabView'
import { useExerciseHistory } from './hooks/useExerciseHistory'
import { HistoryModule, RegisterModule } from './components'
import { Dimensions, View } from 'react-native'

export const ExerciseAdditionalInfoScreen = ({
  variant,
  forcedTrainingData,
  onCallBack,
}: {
  variant?: 'screen' | 'view'
  forcedTrainingData?: TrainingStorePlayer
  onCallBack?: () => void
}) => {
  const { height } = Dimensions.get('window')
  const { trainingData } = useContext(TrainingContext)
  const { colorScheme } = useColorScheme()
  const [step, setStep] = useState(0) // 0 is the first item

  const { itemActivated } = useExerciseHistory(forcedTrainingData ?? trainingData)

  const tabViewData = [
    {
      title: 'Registo',
      content: <RegisterModule trainingData={forcedTrainingData ?? trainingData} />,
    },
    {
      title: 'Histórico',
      content: <HistoryModule trainingData={forcedTrainingData ?? trainingData} />,
    },
  ]

  if (variant === 'view') {
    return (
      <View
        style={{
          padding: 0,
          backgroundColor: switchColor(colorScheme, 'body_secondary_bg'),
          marginTop: -35,
          height: height,
        }}
      >
        <Box style={{ gap: 24, overflow: 'hidden', marginTop: -35 }}>
          <LandingHeader
            customCallBack={onCallBack}
            title={
              <Text.H3Bold textAlign="center">
                {itemActivated.exercise?.alternative[0].title}
              </Text.H3Bold>
            }
          />
          <TabViewMolecule step={step} setStep={setStep} data={tabViewData} />
        </Box>
      </View>
    )
  }
  return (
    <StandardView topColor="body_secondary_bg" useFlatList={true}>
      <Box style={{ gap: 24, overflow: 'hidden' }}>
        <LandingHeader
          title={
            <Text.H3Bold textAlign="center">
              {itemActivated.exercise?.alternative[0].title}
            </Text.H3Bold>
          }
        />
        <TabViewMolecule step={step} setStep={setStep} data={tabViewData} />
      </Box>
    </StandardView>
  )
}
