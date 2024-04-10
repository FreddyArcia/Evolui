import React, { useMemo } from 'react'
import { LandingHeader, LandingHeaderTools } from '@Evolui/components'
import { Hero, HeadlineHeader, EquipmentAndMuscles, Exercises, Training } from './components'
import { TrainingData, TrainingLocalData } from '@Evolui/api/training/type'
import { useAtom } from 'jotai'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { checkTraining, handleOffLineMode } from './utils'
import { Box, Button, Center, Loader, Text } from '@Evolui/design-system'
import { downloadAndSaveTraining, removeTrainingById } from '@Evolui/utils/localStore'
import useInternetConnection from '@Evolui/hooks/useInternetConnection'
import { StandardView } from '@Evolui/design-system/components/StandardView'

import testData from '@Evolui/api/training/test/data.json'

export const TrainingScreen = () => {
  const [appStore, setAppStore] = useAtom<AppStore | null>(appStoreAtom)
  const isConnected = useInternetConnection()

  const onLineTrainingData = useMemo((): TrainingData => testData?.data[0], [testData])

  const localTrainingData = useMemo((): TrainingLocalData | null => {
    if (appStore?.localTraining?.length === 0) {
      return null
    }
    return appStore?.localTraining![0]!
  }, [appStore])

  const data_TR = useMemo(() => {
    console.info(
      '\n[localTrainingData]',
      localTrainingData ? localTrainingData?.image : '[NO HAY DATOS LOCALES]'
    )
    console.info('\n[onLineTrainingData]', onLineTrainingData.image)
    if (!localTrainingData) {
      return onLineTrainingData
    }

    const needUpdateData = checkTraining(onLineTrainingData, isConnected!, appStore?.localTraining!)
    if (!needUpdateData) {
      return localTrainingData
    }

    removeTrainingById(localTrainingData.id, appStore!, setAppStore)
      .then(() => {
        downloadAndSaveTraining(onLineTrainingData, setAppStore).then(() => {
          return localTrainingData
        })
      })
      .catch((error) => console.error('[removeTrainingById]', error))
  }, [onLineTrainingData, localTrainingData])

  if (!data_TR) {
    return (
      <Center height={'100%'}>
        <Box flexDirection='row' alignItems='center' style={{gap: 16}}>
          <Text.Subtitle>Atualização de dados</Text.Subtitle>
          <Loader type="circle" />
        </Box>
      </Center>
    )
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
