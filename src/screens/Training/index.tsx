import React, { useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { LandingHeader, LandingHeaderTools } from '@Evolui/components'
import {
  Hero,
  HeadlineHeader,
  EquipmentAndMuscles,
  ExercisesSwitch,
  AboutTraining,
  WithoutInternet,
  TrainingList,
} from './components'
import { TrainingData, TrainingLocalData, TrainingStages } from '@Evolui/api/training/type'
import { useAtom } from 'jotai'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { checkTraining, handleOffLineMode } from './utils'
import {
  Absolute,
  Box,
  Button,
  Center,
  GradientBox,
  Loader,
  Spacer,
  Text,
  addAlphaToColor,
  switchColor,
} from '@Evolui/design-system'
import { downloadAndSaveTraining, removeTrainingById } from '@Evolui/utils/localStore'
import useInternetConnection from '@Evolui/hooks/useInternetConnection'
import { StandardView } from '@Evolui/design-system/components/StandardView'

import testData from '@Evolui/api/training/test/data.json'
import { logErrorToFirestore } from '@Evolui/utils/logError'
import { router } from 'expo-router'
import { TrainingContext } from '@Evolui/contexts/TrainingContextProps'
import { useColorScheme } from '@Evolui/contexts'

export const TrainingScreen = () => {
  const { colorScheme } = useColorScheme()
  const { setTrainingData } = useContext(TrainingContext)
  const [appStore, setAppStore] = useAtom<AppStore | null>(appStoreAtom)
  const [dataTR, setDataTR] = useState<TrainingData | null>(null)
  const isConnected = useInternetConnection()

  const onLineTrainingData = useMemo((): TrainingData => testData.data[0], [testData])
  const localTrainingData = useMemo((): TrainingData | null => {
    return !appStore?.local_training?.length ? null : appStore?.local_training[0]
  }, [appStore])

  const navigateToDetails = useCallback(() => {
    router.navigate({
      pathname: 'training/training-player',
    })
  }, [])

  const handleStartTraining = (trainingStages: TrainingStages) => {
    if (dataTR) {
      setTrainingData({
        activeTraining: {
          training_stages: trainingStages,
        },
        generalData: {
          title: dataTR.title,
        },
      })
      navigateToDetails()
    }
  }

  useEffect(() => {
    if (!localTrainingData) {
      setDataTR(onLineTrainingData)
    } else {
      const needUpdateData = checkTraining(
        onLineTrainingData,
        isConnected!,
        appStore?.local_training!
      )

      if (!needUpdateData) {
        setDataTR(localTrainingData)
      } else {
        removeTrainingById(localTrainingData.id, appStore!, setAppStore)
          .then(() => {
            downloadAndSaveTraining(onLineTrainingData, setAppStore)
              .then(() => setDataTR(localTrainingData))
              .catch((error) => {
                logErrorToFirestore('[removeTrainingById downloadAndSaveTraining]', error)
              })
          })
          .catch((error) => {
            logErrorToFirestore('[removeTrainingById]', error)
            setDataTR(localTrainingData)
          })
      }
    }
  }, [localTrainingData, onLineTrainingData])

  const handleExercises = (title: 'warm_ups' | 'stretchings' | 'trainings', status: boolean) => {
    setDataTR((prev: TrainingData | null) => {
      if (prev && !status) {
        return {
          ...prev,
          training_stages: {
            ...prev.training_stages,
            [title]: [],
          },
        }
      } else if (prev && status) {
        return {
          ...prev,
          training_stages: {
            ...prev.training_stages,
            [title]: !localTrainingData
              ? onLineTrainingData.training_stages[title]
              : localTrainingData.training_stages[title],
          },
        }
      }
      return prev
    })
  }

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

  if (!isConnected && !localTrainingData) {
    return <WithoutInternet />
  }

  return (
    <StandardView
      cta={
        <Box width={'100%'}>
          <Box width={'100%'} px={20} mb={8} zIndex={1}>
            <Button.Primary
              onPress={() => handleStartTraining(dataTR.training_stages)}
              style={{ width: '100%' }}
            >
              Começar
            </Button.Primary>
          </Box>
          <Absolute zIndex={0} bottom={-24} left={0} height={'120%'} width={'100%'}>
            <GradientBox
              height={'100%'}
              width={'100%'}
              colors={[
                addAlphaToColor(switchColor(colorScheme, 'body_primary_bg'), 'transparent'),
                addAlphaToColor(switchColor(colorScheme, 'body_primary_bg'), 90),
                addAlphaToColor(switchColor(colorScheme, 'body_primary_bg')),
              ]}
            />
          </Absolute>
        </Box>
      }
    >
      <LandingHeader
        tools={
          <LandingHeaderTools
            id={dataTR.id}
            offLineMode={!localTrainingData}
            onCallBack={(action) => {
              handleOffLineMode(action, onLineTrainingData, appStore!, setAppStore)
            }}
          />
        }
      />
      <Hero {...dataTR} />
      <HeadlineHeader {...dataTR} />
      <AboutTraining {...dataTR} />
      <EquipmentAndMuscles {...dataTR} />
      <ExercisesSwitch data={dataTR} onCallback={handleExercises} />
      <TrainingList trainingStages={dataTR.training_stages} />
      <Spacer y={60} />
    </StandardView>
  )
}
