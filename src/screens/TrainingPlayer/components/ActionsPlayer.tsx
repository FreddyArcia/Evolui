import {
  Absolute,
  Box,
  GradientBox,
  addAlphaToColor,
  shadows,
  switchColor,
  Text,
  Row,
  Column,
} from '@Evolui/design-system'
import { useColorScheme, TrainingContext, TrainingStorePlayer } from '@Evolui/contexts'
import { useContext, useEffect, useMemo, useState } from 'react'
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
export type ActionsPlayerVariants = 'listPlayer' | 'itemPlayer'
export const ActionsPlayerCommands = ({
  onCallBack,
  variant,
  trainingData,
  updateExerciseStatus,
  handleReset,
}: {
  onCallBack?: () => void
  variant: ActionsPlayerVariants
  handleReset: () => void
  trainingData: TrainingStorePlayer
  updateExerciseStatus: (
    exerciseIndex: number,
    roundIndex: number,
    stageIndex: number,
    is_done: boolean
  ) => void
}) => {
  const { colorScheme } = useColorScheme()
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)
  const [isTraining, setIsTraining] = useAtom(isTrainingStateAtom)
  const [, setTrainingState] = useAtom(trainingStateAtom)
  const { itemActivated } = useTrainingData(trainingData)
  const { exercise } = itemActivated
  const alternaticeActive = useMemo(
    () => exercise?.alternative.find((i) => i.is_selected),
    [exercise]
  )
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
        record.alternative_id === recordData.alternative_id &&
        record.date === recordData.date
    )

    if (!duplicateRecord) {
      await createRecord(recordData, appStore?.user?.user_uuid!)
      console.log('[response] [createRecord]', recordData)
    } else {
      console.info('[info] [createRecord] El Registro ya existe, no se creará nuevamente.')
    }
  }

  const manageTrainingProcess = async (action: ActionsPlayer) => {
    await handlePlayer(action, trainingState, updateExerciseStatus, setIsTraining, setTrainingState)
      .then(({ initiateRest }) => {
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
      })
      .finally(() => handleAddRecord())
  }

  useEffect(() => {
    const handleForwardAction = async () => {
      await handleAddRecord()
    }
    if (isTraining) {
      handleForwardAction()
    }
  }, [itemActivated])

  if (!itemActivated || !itemActivated.exercise) {
    return
  }

  return (
    <Box style={styles(colorScheme, variant).playerContainar}>
      <Box style={styles(colorScheme, variant).playerBox}>
        <Box
          style={styles(colorScheme, variant).playerCard}
          {...shadows[variant === 'listPlayer' ? '5' : '0']}
        >
          {variant === 'listPlayer' ? (
            <ItemList
              onCallBack={onCallBack}
              restTime={restTime}
              round={itemActivated.round!}
              exercise={itemActivated.exercise}
              isCommandsPlayer
            />
          ) : (
            <Row style={{ gap: 8 }} alignItems="center" px={20} pt={16} py={8}>
              <Column flex={1}>
                <Text.BodyBold>{alternaticeActive?.title}</Text.BodyBold>
                <Text.Body>
                  sets {itemActivated.round?.sets_done! + 1}/{itemActivated.round?.sets}
                </Text.Body>
              </Column>
              {alternaticeActive?.type === 'repeat' ? (
                <Column style={{ alignItems: 'center' }}>
                  <Box
                    style={{
                      borderWidth: 1,
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 70,
                      height: 70,
                      borderRadius: 35,
                    }}
                  >
                    <Text.BodyBold>{alternaticeActive?.repeats_by_sets}</Text.BodyBold>
                    <Text>reps</Text>
                  </Box>
                </Column>
              ) : (
                <Column style={{ alignItems: 'center' }}>
                  <Box
                    style={{
                      borderWidth: 1,
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 70,
                      height: 70,
                      borderRadius: 35,
                    }}
                  >
                    <Text.BodyBold>{alternaticeActive?.time_by_sets}</Text.BodyBold>
                    <Text>segundos</Text>
                  </Box>
                </Column>
              )}
            </Row>
          )}
          <CommandsPlayer
            isPlay={isTraining}
            isResting={isResting}
            handlePlayer={manageTrainingProcess}
            handleReset={handleReset}
            variant={variant}
          />
          {variant === 'itemPlayer' && (
            <ItemList
              restTime={restTime}
              round={itemActivated.round!}
              exercise={itemActivated.exercise}
              isCommandsPlayer
              variant={variant}
            />
          )}
        </Box>
      </Box>
      {variant === 'listPlayer' && (
        <Absolute style={styles(colorScheme, variant).absoluteGradientBox}>
          <GradientBox
            height={'100%'}
            width={'100%'}
            colors={[
              addAlphaToColor(switchColor(colorScheme, 'body_secondary_bg'), 'transparent'),
              addAlphaToColor(switchColor(colorScheme, 'body_secondary_bg')),
            ]}
          />
        </Absolute>
      )}
    </Box>
  )
}
