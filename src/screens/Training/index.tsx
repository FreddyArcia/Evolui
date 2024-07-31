import React from 'react'
import { useAtom } from 'jotai'
import { handleOffLineMode } from './utils'
import { Box, Spacer, switchColor } from '@Evolui/design-system'
import { useTrainingData } from './hooks/useTrainingData'
import { AppStore, appStoreAtom } from '@Evolui/store'
import useInternetConnection from '@Evolui/hooks/useInternetConnection'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import { LandingHeader, LandingHeaderTools } from '@Evolui/components'
import {
  Hero,
  HeadlineHeader,
  EquipmentAndMuscles,
  ExercisesSwitch,
  AboutTraining,
  WithoutInternet,
  TrainingList,
  StartButton,
  UpdatingData,
} from './components'
import { useColorScheme } from '@Evolui/contexts'

export const TrainingScreen = () => {
  const isConnected = useInternetConnection()
  const [appStore, setAppStore] = useAtom<AppStore | null>(appStoreAtom)
  const { dataTR, localTD, onLineTD, switchExercises } = useTrainingData()
  const { colorScheme } = useColorScheme()

  if (!dataTR) {
    return <UpdatingData />
  }

  if (!isConnected && !localTD) {
    return <WithoutInternet />
  }

  return (
    <StandardView cta={<StartButton {...dataTR} />} topColor="body_secondary_bg">
      <Box backgroundColor={switchColor(colorScheme, 'body_secondary_bg')}>
        <LandingHeader
          tools={
            <LandingHeaderTools
              id={dataTR.id!}
              offLineMode={!localTD}
              onCallBack={(action) => {
                handleOffLineMode(action, onLineTD, appStore!, setAppStore)
              }}
            />
          }
        />
        <Hero {...dataTR} />
        <Box style={{ gap: 32 }}>
          <HeadlineHeader {...dataTR} />
          <AboutTraining {...dataTR} />
          <EquipmentAndMuscles {...dataTR} />
          <ExercisesSwitch data={dataTR} onCallback={switchExercises} />
          <TrainingList trainingStages={dataTR.training_stages!} />
          <Spacer y={20} />
        </Box>
      </Box> 
    </StandardView>
  )
}
