import React from 'react'
import { useAtom } from 'jotai'
import { handleOffLineMode } from './utils'
import { Spacer } from '@Evolui/design-system'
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

export const TrainingScreen = () => {
  const isConnected = useInternetConnection()
  const [appStore, setAppStore] = useAtom<AppStore | null>(appStoreAtom)
  const { dataTR, localTD, onLineTD, switchExercises } = useTrainingData()

  if (!dataTR) {
    return <UpdatingData />
  }

  if (!isConnected && !localTD) {
    return <WithoutInternet />
  }

  return (
    <StandardView cta={<StartButton {...dataTR} />}>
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
      <HeadlineHeader {...dataTR} />
      <AboutTraining {...dataTR} />
      <EquipmentAndMuscles {...dataTR} />
      <ExercisesSwitch data={dataTR} onCallback={switchExercises} />
      <TrainingList trainingStages={dataTR.training_stages!} />
      <Spacer y={60} />
    </StandardView>
  )
}
