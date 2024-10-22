import { useEffect, useMemo, useState } from 'react'
import { useAtom } from 'jotai'
import { AppStore, appStoreAtom } from '@Evolui/store'
import useInternetConnection from '@Evolui/hooks/useInternetConnection'
import testData from '@Evolui/api/training/test/dataV3-barbara-treino-3.json' // dataV3-barbara-treino-3 || dataV2
import { TrainingData } from '@Evolui/api/training/type'
import { checkTraining } from '../utils'
import { downloadAndSaveTraining, removeTrainingById } from '@Evolui/utils/localStore'
import { logErrorToFirestore } from '@Evolui/utils/logError'
import { calendarDataAtom } from '@Evolui/store/training'
import { useGetTrainingIsoByUuid } from '@Evolui/hooks/api/training-isolateds/useGetTrainingIsoByUuid'
import { useGetWishedTraining } from '@Evolui/hooks/api/wishedList/useGetWishedTraining'
import {
  AditionalsStages,
  AditionalsStagesToPlayer,
  SetData,
  StagesData,
  StagesDataToPlayer,
} from '@Evolui/api/strapi/training-isolateds/type'

export const useTrainingData = ({
  training_uuid,
  program_uuid,
}: {
  training_uuid: string
  program_uuid?: string | null
}) => {
  const [appStore, setAppStore] = useAtom<AppStore | null>(appStoreAtom)
  const [dataTR, setDataTR] = useState<TrainingData | null>(null)
  const isConnected = useInternetConnection()
  const { handleGetTrainingIsoByUuid, trainingIso } = useGetTrainingIsoByUuid({ populate: true })
  const { handleGetWishedTraining, trainingWished } = useGetWishedTraining()

  // Strapi DATA
  const [stagesDataStrapi, setStagesDataStrapi] = useState<StagesDataToPlayer | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<boolean>(false)

  const prepareStageData = () => {
    if (trainingIso) {
      const aditionalsStages: AditionalsStagesToPlayer = {
        warm_up: trainingIso?.attributes.warm_up!.data?.attributes.Sets?.map((round) => ({
          ...round,
          sets_done: round.sets_done || 0, // Inicializamos sets_done a 0 si no está definido
        })),
        stretche: trainingIso?.attributes.stretche!.data?.attributes.Sets?.map((round) => ({
          ...round,
          sets_done: round.sets_done || 0, // Inicializamos sets_done a 0 si no está definido
        })),
      }
      const stagesData: StagesDataToPlayer = {
        ...aditionalsStages,
        main_training: trainingIso?.attributes.main_training?.map((round) => ({
          ...round,
          sets_done: round.sets_done || 0, // Inicializamos sets_done a 0 si no está definido
        })),
      }
      return stagesData
    }
    return null
  }

  const fetchData = async () => {
    setLoading(true)
    setError(false)
    try {
      if (program_uuid && training_uuid && !trainingIso) {
      } else if (training_uuid && !trainingIso) {
        await handleGetTrainingIsoByUuid(training_uuid)
      }
      if (!trainingWished) {
        await handleGetWishedTraining(appStore?.user?.user_uuid!)
      }
    } catch {
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])
  useEffect(() => {
    setStagesDataStrapi(prepareStageData())
  }, [trainingIso])
  // onLIneTrainingData
  const onLineTD = useMemo((): TrainingData => testData.data[0], [testData])

  // localTrainingData
  const localTD = useMemo((): TrainingData | null => {
    return appStore?.local_training ? appStore?.local_training[0] : null
  }, [appStore])

  const [, setCalendarData] = useAtom(calendarDataAtom)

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
      const calendarData = dataTR.training_data?.schedule
      calendarData ? setCalendarData(calendarData) : setCalendarData(null)
    }
  }, [])

  const switchExercises = (title: 'warm_ups' | 'stretchings', status: boolean) => {
    if (title === 'warm_ups') {
      setStagesDataStrapi((pref) => {
        const data = prepareStageData()
        if (!pref || !data || !data.warm_up) return prepareStageData()
        return { ...pref, warm_up: status ? data.warm_up : undefined }
      })
    }
    if (title === 'stretchings') {
      setStagesDataStrapi((pref) => {
        const data = prepareStageData()
        if (!pref || !data) return prepareStageData()
        return { ...pref, stretche: status ? data.stretche : undefined }
      })
    }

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
    stagesDataStrapi,
    trainingIso,
    trainingWished,
    dataTR,
    isConnected,
    localTD,
    onLineTD,
    switchExercises,
  }
}
