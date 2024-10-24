import { StagesDataStorePlayer, TrainingContext, useColorScheme } from '@Evolui/contexts'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import React, { useContext, useEffect, useState } from 'react'
import { LandingHeader } from '@Evolui/components'
import { Box, Text, switchColor } from '@Evolui/design-system'
import { TabViewMolecule } from '@Evolui/components/molecules/tabView'
import { useExerciseHistory } from './hooks/useExerciseHistory'
import { HistoryModule, RegisterModule } from './components'
import { Dimensions, View } from 'react-native'
import { GetHistoriesData } from '@Evolui/api/firestore/fitness/records/type'

export const ExerciseAdditionalInfoScreen = ({
  variant,
  forcedTrainingData,
  onCallBack,
}: {
  variant?: 'screen' | 'view'
  forcedTrainingData?: StagesDataStorePlayer
  onCallBack?: () => void
}) => {
  const { height } = Dimensions.get('window')
  const { stagesData } = useContext(TrainingContext)
  const { colorScheme } = useColorScheme()
  const [step, setStep] = useState(0) // 0 is the first item
  const [currentRecord, setCurrentRecord] = useState<GetHistoriesData | null>(null)
  const [history, setHistory] = useState<GetHistoriesData[] | null>(null)

  const { itemActivated } = useExerciseHistory(forcedTrainingData ?? stagesData)
  const { fetchExerciseHistory } = useExerciseHistory(forcedTrainingData ?? stagesData)
  
  useEffect(() => {
    const loadHistory = async () => {
      const response = await fetchExerciseHistory()
      setHistory(response?.historiesRecord ?? null)
      setCurrentRecord(response?.currentRecord ?? null)
    }

    if (!history || !currentRecord) {
      loadHistory()
    }
  }, [stagesData])


  const tabViewData = [
    {
      title: 'Registo',
      content: <RegisterModule currentRecord={currentRecord!} stagesData={forcedTrainingData ?? stagesData} />,
    },
    {
      title: 'Histórico',
      content: <HistoryModule history={history} />,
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
                {itemActivated?.exercise?.Main_exercise.data?.attributes.Name}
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
              {itemActivated?.exercise?.Main_exercise.data?.attributes.Name}
            </Text.H3Bold>
          }
        />
        <TabViewMolecule step={step} setStep={setStep} data={tabViewData} />
      </Box>
    </StandardView>
  )
}
