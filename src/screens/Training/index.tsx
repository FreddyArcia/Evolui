import React, { useMemo } from 'react'
import { LandingHeader, LandingHeaderTools } from '@Evolui/components'
import { Hero, HeadlineHeader, EquipmentAndMuscles, Exercises, Training, Heating } from './components'
import { TrainingData } from '@Evolui/api/training/type'
import testData from '@Evolui/api/training/test/data.json'
import { useAtom } from 'jotai'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { checkTraining, handleOffLineMode } from './utils'
import { Button, StandardView } from '@Evolui/design-system'
import { downloadAndSaveTraining, removeTrainingById } from '@Evolui/utils/localStore'
import useInternetConnection from '@Evolui/hooks/useInternetConnection'


export const TrainingScreen = () => {
  const [appStore, setAppStore] = useAtom<AppStore | null>(appStoreAtom)
  const isConnected = useInternetConnection()

  const onLineTrainingData = useMemo((): TrainingData => testData?.data[0], [testData])

  const localTrainingData = useMemo((): TrainingData | null => {
    return appStore?.localTraining?.length ? appStore?.localTraining[0] : null
  }, [appStore])

  const data_TR = useMemo(() => {
    if (localTrainingData) {
      const needUpdateData = checkTraining(onLineTrainingData, isConnected!, appStore!)
      if (needUpdateData) {
        removeTrainingById(localTrainingData.id, appStore!, setAppStore)
        downloadAndSaveTraining(onLineTrainingData, setAppStore)
      }
      return localTrainingData
    }
    return onLineTrainingData
  }, [localTrainingData, onLineTrainingData])

  if(!data_TR) {
    return;
  }
  return (
    <StandardView cta={<Button>Começar</Button>}>
      <LandingHeader
        tools={
          <LandingHeaderTools
            id={data_TR.id}
            offLineMode={!localTrainingData}
            onLineMode={!!localTrainingData}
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
      <Heating {...data_TR.warm_ups}/>
      <Training {...data_TR} />
    </StandardView>
  )
}
