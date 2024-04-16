import React, { useEffect, useMemo, useState } from 'react'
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

  const onLineTrainingData = useMemo((): TrainingData => testData.data[0], [testData])

  const localTrainingData = useMemo((): TrainingLocalData | null => {
    if (!appStore?.local_training?.length) {
      return null
    }
    return appStore?.local_training[0]
  }, [appStore])
  const [dataTR, setDataTR] = useState<TrainingData | null>(null);

  useEffect(() => {
    if (!localTrainingData) {
      setDataTR(onLineTrainingData);
    } else {
      const needUpdateData = checkTraining(onLineTrainingData, isConnected!, appStore?.local_training!);

      if (!needUpdateData) {
        setDataTR(localTrainingData);
      } else {
        removeTrainingById(localTrainingData.id, appStore!, setAppStore)
          .then(() => {
            downloadAndSaveTraining(onLineTrainingData, setAppStore)
              .then(() => setDataTR(localTrainingData))
              .catch(error => console.error('[downloadAndSaveTraining]', error));
          })
          .catch((error) => {
            console.error('[removeTrainingById]', error);
            setDataTR(localTrainingData);
          });
      }
    }
  }, [localTrainingData, onLineTrainingData]);

  if (!dataTR) {
    return (
      <Center height={'100%'}>
        <Box flexDirection="row" alignItems="center" style={{ gap: 16 }}>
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
            id={dataTR.id}
            offLineMode={!localTrainingData}
            onCallBack={(data) => {
              handleOffLineMode(data, onLineTrainingData, appStore!, setAppStore)
            }}
          />
        }
      />
      <Hero {...dataTR} />
      <HeadlineHeader {...dataTR} />
      <EquipmentAndMuscles {...dataTR} />
      <Exercises {...dataTR} />
      {dataTR.training_stages.trainings && <Training data={dataTR.training_stages.trainings} />}
    </StandardView>
  )
}
