import React, { useMemo } from 'react'
import { LandingHeader, LandingHeaderTools } from '@Evolui/components'
import { Hero, HeadlineHeader, EquipmentAndMuscles, Exercises, Training } from './components'
import { TrainingData, TrainingLocalData } from '@Evolui/api/training/type'
import testData from '@Evolui/api/training/test/data.json'
import { useAtom } from 'jotai'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { checkTraining, handleOffLineMode } from './utils'
import { Button } from '@Evolui/design-system'
import { downloadAndSaveTraining, removeTrainingById } from '@Evolui/utils/localStore'
import useInternetConnection from '@Evolui/hooks/useInternetConnection'
import { StandardView } from '@Evolui/design-system/components/StandardView'

export const TrainingScreen = () => {
  const [appStore, setAppStore] = useAtom<AppStore | null>(appStoreAtom)
  const isConnected = useInternetConnection()

  const onLineTrainingData = useMemo((): TrainingData => testData?.data[0], [testData])

  const localTrainingData = useMemo((): TrainingLocalData | null => {
    return appStore?.localTraining?.length ? appStore?.localTraining[0] : null
  }, [appStore])

  const data_TR = useMemo(() => {
    console.info('\n[localTrainingData]', localTrainingData)
    if (!localTrainingData) {
      return onLineTrainingData
    }

    console.info('\n[onLineTrainingData]', onLineTrainingData)
    const needUpdateData = checkTraining(onLineTrainingData, isConnected!, appStore!)
    if (!needUpdateData) {
      return localTrainingData
    }

    removeTrainingById(localTrainingData.id, appStore!, setAppStore)
    downloadAndSaveTraining(onLineTrainingData, setAppStore)

    return localTrainingData
  }, [localTrainingData, onLineTrainingData])

  if (!data_TR) {
    return
  }

  return (
    <StandardView cta={<Button>Começar</Button>}>
      <LandingHeader
        tools={
          <LandingHeaderTools
            id={data_TR.id}
            offLineMode={!localTrainingData}
            onCallBack={(data) => {
              handleOffLineMode(data, onLineTrainingData, appStore!, setAppStore)
            }}
          />
        }
      />
      <Hero {...data_TR} />
      <HeadlineHeader {...data_TR} />
      <EquipmentAndMuscles {...data_TR} />
      <Exercises {...data_TR} />
      {data_TR.training_stages.trainings && <Training data={data_TR.training_stages.trainings} />}
    </StandardView>
  )
}
