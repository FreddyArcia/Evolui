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
import { TrainingData } from '@Evolui/api/training/typeV2'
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

import testData from '@Evolui/api/training/test/dataV2.json'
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
    return appStore?.local_training ? appStore?.local_training[0] : null
  }, [appStore])

  const navigateToDetails = useCallback(() => {
    router.navigate({
      pathname: 'training/training-player',
    })
  }, [])

  const handleStartTraining = (dataTR: TrainingData) => {
    const newDataTR = JSON.parse(JSON.stringify(dataTR))
    if (newDataTR) {
      setTrainingData({
        activeTraining: {
          training_stages: newDataTR.training_stages,
        },
        generalData: {
          ...newDataTR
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
        removeTrainingById(localTrainingData.id!, appStore!, setAppStore)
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
      if (!prev) return prev
      const index = prev.training_stages?.findIndex((stage) => stage.category === title)

      if (status) {
        const newTrainingStages = localTrainingData
          ? localTrainingData.training_stages
          : onLineTrainingData.training_stages
        const newStageIndex = newTrainingStages?.findIndex((stage) => stage.category === title)

        if (newStageIndex !== -1) {
          if (index === -1) {
            return {
              ...prev,
              training_stages: [...prev.training_stages!, newTrainingStages![newStageIndex!]],
            }
          } else {
            return {
              ...prev,
              training_stages: [
                ...prev.training_stages?.slice(0, index)!,
                newTrainingStages![newStageIndex!],
                ...prev.training_stages?.slice(index! + 1)!,
              ],
            }
          }
        } else {
          return prev
        }
      } else {
        if (index !== -1) {
          return {
            ...prev,
            training_stages: [
              ...prev.training_stages?.slice(0, index)!,
              ...prev.training_stages?.slice(index! + 1)!,
            ],
          }
        } else {
          return prev
        }
      }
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
            <Button.Primary onPress={() => handleStartTraining(dataTR)} style={{ width: '100%' }}>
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
            id={dataTR.id!}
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
      <TrainingList trainingStages={dataTR.training_stages!} />
      <Spacer y={60} />
    </StandardView>
  )
}
