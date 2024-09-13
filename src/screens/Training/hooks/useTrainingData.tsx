import { useEffect, useMemo, useState } from 'react'
import { useAtom } from 'jotai'
import { AppStore, appStoreAtom } from '@Evolui/store'
import useInternetConnection from '@Evolui/hooks/useInternetConnection'
import testData from '@Evolui/api/training/test/dataV3-barbara-treino-3.json'  // dataV3-barbara-treino-3 || dataV2
import { TrainingData } from '@Evolui/api/training/type'
import { checkTraining } from '../utils'
import { downloadAndSaveTraining, removeTrainingById } from '@Evolui/utils/localStore'
import { logErrorToFirestore } from '@Evolui/utils/logError'
import { calendarDataAtom } from '@Evolui/store/training'

export const useTrainingData = () => {
  const [appStore, setAppStore] = useAtom<AppStore | null>(appStoreAtom)
  const [dataTR, setDataTR] = useState<TrainingData | null>(null)
  const isConnected = useInternetConnection()

  // onLIneTrainingData
  const onLineTD = useMemo((): TrainingData => testData.data[0], [testData])

  // localTrainingData
  const localTD = useMemo((): TrainingData | null => {
    return appStore?.local_training ? appStore?.local_training[0] : null
  }, [appStore])

  const [, setCalendarData] = useAtom(calendarDataAtom);

  useMemo(() => {
    if (!localTD) {
      setDataTR(onLineTD)
    } else {
      const needUpdateData = checkTraining(onLineTD, isConnected!, appStore?.local_training!)

      if (!needUpdateData) {
        setDataTR(localTD)
      } else {
        removeTrainingById(localTD.id!, appStore!, setAppStore)
          .then(() => {
            downloadAndSaveTraining(onLineTD, setAppStore)
              .then(() => setDataTR(localTD))
              .catch((error) => {
                logErrorToFirestore('[removeTrainingById downloadAndSaveTraining]', error)
              })
          })
          .catch((error) => {
            logErrorToFirestore('[removeTrainingById]', error)
            setDataTR(localTD)
          })
      }
    }
  }, [localTD, onLineTD, isConnected, appStore])


  useEffect(() => {
    if (dataTR) {
      const calendarData = dataTR.training_data?.schedule;
      (calendarData) ? setCalendarData(calendarData) : setCalendarData(null);
    }
  }, [])

  const switchExercises = (title: 'warm_ups' | 'stretchings' | 'trainings', status: boolean) => {
    setDataTR((prev: TrainingData | null) => {
      if (!prev) return prev
      const index = prev.training_stages?.findIndex((stage) => stage.category === title)
      const getNewTrainingStages = () => {
        const stages = localTD ? localTD.training_stages : onLineTD.training_stages
        const newStageIndex = stages?.findIndex((stage) => stage.category === title)
        return newStageIndex !== -1 ? stages![newStageIndex!] : null
      }

      const newStage = getNewTrainingStages()
      const pts = prev.training_stages

      if (status && newStage) {
        if (index === -1) {
          return {
            ...prev,
            training_stages: [...pts!, newStage],
          }
        } else {
          return {
            ...prev,
            training_stages: [...pts?.slice(0, index)!, newStage, ...pts?.slice(index! + 1)!],
          }
        }
      } else {
        if (!status && index !== -1) {
          return {
            ...prev,
            training_stages: [...pts?.slice(0, index)!, ...pts?.slice(index! + 1)!],
          }
        } else {
          return prev
        }
      }
    })
  }

  return {
    dataTR,
    isConnected,
    localTD,
    onLineTD,
    switchExercises,
  }
}

