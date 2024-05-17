import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { LandingHeader, LandingHeaderTools } from '@Evolui/components'
import { Hero, HeadlineHeader, EquipmentAndMuscles, Exercises, Training } from './components'
import { TrainingData, TrainingLocalData, TrainingStages } from '@Evolui/api/training/type'
import { useAtom } from 'jotai'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { checkTraining, handleOffLineMode } from './utils'
import { Box, Button, Center, Loader, Spacer, Text } from '@Evolui/design-system'
import { downloadAndSaveTraining, removeTrainingById } from '@Evolui/utils/localStore'
import useInternetConnection from '@Evolui/hooks/useInternetConnection'
import { StandardView } from '@Evolui/design-system/components/StandardView'

import testData from '@Evolui/api/training/test/data.json'
import { logErrorToFirestore } from '@Evolui/utils/logError'
import { useColorScheme } from '@Evolui/contexts'
import { router } from 'expo-router'

export const TrainingScreen = () => {
  const { colorScheme } = useColorScheme()
  const [appStore, setAppStore] = useAtom<AppStore | null>(appStoreAtom)
  const isConnected = useInternetConnection()

  const onLineTrainingData = useMemo((): TrainingData => testData.data[0], [testData])

  const localTrainingData = useMemo((): TrainingLocalData | null => {
    return !appStore?.local_training?.length ? null : appStore?.local_training[0]
  }, [appStore])

  const [dataTR, setDataTR] = useState<TrainingData | null>(null)
  const navigateToDetails = useCallback(() => {
    router.navigate({
      pathname: 'training/training-player',
    })
  }, [])
  const handleStartTraining = (trainingStages: TrainingStages) => {
    if (dataTR) {
      if (!localTrainingData) {
        handleOffLineMode(
          { action: 'offLineMode', id: dataTR.id },
          onLineTrainingData,
          appStore!,
          setAppStore
        )
      }
      navigateToDetails()
    }
    console.log('[handleStartTraining]', trainingStages)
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
                console.error('[downloadAndSaveTraining]', error)
              })
          })
          .catch((error) => {
            logErrorToFirestore('[removeTrainingById]', error)
            console.error('[removeTrainingById]', error)
            setDataTR(localTrainingData)
          })
      }
    }
  }, [localTrainingData, onLineTrainingData])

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
    return (
      <Center height={'100%'}>
        <Box flexDirection="row" alignItems="center" style={{ gap: 16, padding: 18 }}>
          <Text.Subtitle>
            Este exercício não é descarregado para o seu telemóvel, é necessário ter acesso à
            Internet para o visualizar.
          </Text.Subtitle>
        </Box>
      </Center>
    )
  }

  return (
    <StandardView
      cta={
        <Button.Primary
          onPress={() => {
            handleStartTraining(dataTR.training_stages)
          }}
        >
          Começar
        </Button.Primary>
      }
    >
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
      <Box p={8}>
        <Spacer y={60} />
      </Box>
    </StandardView>
  )
}
