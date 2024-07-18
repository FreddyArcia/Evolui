import {
  Absolute,
  Box,
  GradientBox,
  addAlphaToColor,
  shadows,
  switchColor,
} from '@Evolui/design-system'
import { useColorScheme, TrainingContext } from '@Evolui/contexts'
import { useContext, useEffect, useState } from 'react'
import { ItemList } from '@Evolui/components/atoms/ItemList'
import { CommandsPlayer } from './CommandsPlayer'
import { handlePlayer } from '../lib/handlePlayer'
import { ActionsPlayer } from '../type'
import { isTrainingStateAtom, trainingStateAtom } from '@Evolui/store/training'
import { useTrainingData, useCurrentTrainingState } from '../hook'
import { useAtom } from 'jotai'
import { styles } from './styles'
import { createFitnessTraining, getFitnessTraining } from '@Evolui/api/firestore/trainings'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { useExerciseHistory } from '@Evolui/screens/ExerciseAdditionalInfo/hooks/useExerciseHistory'
import { createRecord, getRecords } from '@Evolui/api/firestore/records'
import { RecordData } from '@Evolui/api/firestore/records/type'

export const ActionsPlayerCommands = ({ handleReset }: { handleReset: () => void }) => {
  const { colorScheme } = useColorScheme()
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)
  const [isTraining, setIsTraining] = useAtom(isTrainingStateAtom)
  const [, setTrainingState] = useAtom(trainingStateAtom)

  const { trainingData, updateExerciseStatus } = useContext(TrainingContext)
  const { itemActivated } = useTrainingData(trainingData)
  const trainingState = useCurrentTrainingState(trainingData)
  const { setsDataLS, IDs_collections } = useExerciseHistory()

  const [restTime, setRestTime] = useState(0)
  const [isResting, setIsResting] = useState(false)

  const handleAddRecord = async () => {
    const fitnessTrainingExists = await getFitnessTraining(appStore?.user?.user_uuid!)

    if (!fitnessTrainingExists) {
      const prev_data = { user_uuid: appStore?.user?.user_uuid! }
      await createFitnessTraining(prev_data)
    }

    const recordData: RecordData = {
      ...IDs_collections,
      category: itemActivated.category,
      date: new Date().toISOString().split('T')[0],
      sets: setsDataLS,
    }

    const existingRecords = await getRecords(appStore?.user?.user_uuid!)
    const duplicateRecord = existingRecords?.find(
      (record) =>
        record.training_id === recordData.training_id &&
        record.stage_id === recordData.stage_id &&
        record.round_id === recordData.round_id &&
        record.exercise_id === recordData.exercise_id &&
        record.alternative_id === recordData.alternative_id
    )

    if (!duplicateRecord) {
      await createRecord(recordData, appStore?.user?.user_uuid!)
      console.log('[response] [createRecord]', recordData)
    } else {
      console.log('[info] [createRecord] Registro duplicado, no se creará nuevamente.')
    }
  }

  const manageTrainingProcess = async (action: ActionsPlayer) => {
    await handlePlayer(
      action,
      trainingState,
      updateExerciseStatus,
      setIsTraining,
      setTrainingState
    ).then(({ initiateRest }) => {
      if (initiateRest) {
        setIsResting(true)
        setRestTime(itemActivated.round?.rest_round!)
        const timerId = setInterval(() => {
          setRestTime((currentRestTime) => {
            if (currentRestTime > 1) {
              return currentRestTime - 1
            } else {
              clearInterval(timerId)
              setIsResting(false)
              return 0
            }
          })
        }, 1000)
      }
    }).finally(()=>handleAddRecord())
  }

  useEffect(() => {
    const handleForwardAction = async () => {
      await handleAddRecord()
    }
    if (isTraining) {
      handleForwardAction()
    }
  }, [itemActivated])

  return (
    <Box style={styles(colorScheme).playerContainar}>
      <Box style={styles(colorScheme).playerBox}>
        {itemActivated?.exercise && (
          <Box style={styles(colorScheme).playerCard} {...shadows['5']}>
            <ItemList
              restTime={restTime}
              round={itemActivated.round!}
              exercise={itemActivated.exercise}
              isCommandsPlayer
            />
            <CommandsPlayer
              isPlay={isTraining}
              isResting={isResting}
              handlePlayer={manageTrainingProcess}
              handleReset={handleReset}
            />
          </Box>
        )}
      </Box>
      <Absolute style={styles(colorScheme).absoluteGradientBox}>
        <GradientBox
          height={'100%'}
          width={'100%'}
          colors={[
            addAlphaToColor(switchColor(colorScheme, 'body_secondary_bg'), 'transparent'),
            addAlphaToColor(switchColor(colorScheme, 'body_secondary_bg')),
          ]}
        />
      </Absolute>
    </Box>
  )
}
