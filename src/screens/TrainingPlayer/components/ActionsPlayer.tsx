import { Box, shadows, Text, Row, Column } from '@Evolui/design-system'
import { useColorScheme } from '@Evolui/contexts'
import { useEffect, useMemo, useState } from 'react'
import { ItemList } from '@Evolui/components/atoms/ItemList'
import { CommandsPlayer } from './CommandsPlayer'
import { ResponseHandlePlayer, handlePlayer } from '../lib/handlePlayer'
import { ActionsPlayer } from '../type'
import { isTrainingStateAtom, trainingStateAtom } from '@Evolui/store/training'
import { useTrainingData, useCurrentTrainingState } from '../hook'
import { useAtom } from 'jotai'
import { styles } from './styles'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { useExerciseHistory } from '@Evolui/screens/ExerciseAdditionalInfo/hooks/useExerciseHistory'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'
import { AbsoluteGradientBox } from './AbsoluteGradientBox'
import { ActionsPlayerCommandsProps } from './type'
import { handleAddRecord } from '../lib/handleAddRecord'
import { appEgerciciosCounterAtom } from '@Evolui/store/training/egerciciosCounter'

export const ActionsPlayerCommands = ({
  onCallBack,
  variant,
  trainingData,
  updateExerciseStatus,
  handleReset,
  setCallBackRestTime,
}: ActionsPlayerCommandsProps) => {
  const { colorScheme } = useColorScheme()
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)
  const [isTraining, setIsTraining] = useAtom(isTrainingStateAtom)
  const [, setTrainingState] = useAtom(trainingStateAtom)
  const [, setEgerciciosCounterType] = useAtom(appEgerciciosCounterAtom)
  const { itemActivated, nextItem } = useTrainingData(trainingData)

  const { exercise, category, round } = itemActivated

  const alternaticeActive = useMemo(
    () => exercise?.alternative.find((i) => i.is_selected),
    [exercise]
  )
  const trainingState = useCurrentTrainingState(trainingData)
  const { setsDataLS, IDs_collections } = useExerciseHistory()
  const { goToTrainingViews } = useNavigateTo()
  const [restTime, setRestTime] = useState(0)
  const [isResting, setIsResting] = useState(false)

  const manageTrainingProcess = async (action: ActionsPlayer) => {
    if (action === 'forward' || action === 'back') {
      setEgerciciosCounterType((prev) => ({
        ...prev,
        finished:
          action === 'forward' && prev.finished < prev.toDo && prev.finished < prev.toDo
            ? prev.finished + 1
            : action === 'back' && prev.finished > 0
              ? prev.finished - 1
              : prev.finished,
      }))
    }
    if (action === 'play' || action === 'pause') {
      setEgerciciosCounterType((prev) => ({
        ...prev,
        isPlay: action === 'play'
      }))
    }
    await handlePlayer(action, trainingState, updateExerciseStatus, setIsTraining, setTrainingState)
      .then(({ initiateRest, type }: ResponseHandlePlayer) => {
        if (initiateRest) {
          setIsResting(true)
          setRestTime(type !== 'short' ? round?.rest_round! : round?.rest_final_round!)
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
      .finally(() => handleAddRecord({ appStore, IDs_collections, category, setsDataLS }))
  }

  useEffect(() => {
    if (setCallBackRestTime) {
      setCallBackRestTime(restTime)
    }
  }, [restTime])

  useEffect(() => {
    const handleForwardAction = async () => {
      await handleAddRecord({ appStore, IDs_collections, category, setsDataLS })
    }
    if (isTraining) {
      handleForwardAction()
    }
  }, [itemActivated])

  if (!round || !exercise) {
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
              onCallBack={() => onCallBack!('open')}
              restTime={restTime}
              round={round!}
              exercise={exercise}
              isCommandsPlayer
            />
          ) : restTime === 0 ? (
            <Row style={{ gap: 8 }} alignItems="center" px={20} pt={16} py={8}>
              <Column flex={1}>
                <Text.BodyBold>{alternaticeActive?.title}</Text.BodyBold>
                <Text.Body>
                  sets {round?.sets_done! + 1}/{round?.sets}
                </Text.Body>
              </Column>
              <Column style={{ alignItems: 'center' }}>
                <Box style={styles(colorScheme, variant).treiningStep}>
                  <Text.BodyBold style={{ color: '#3479F6' }}>
                    {alternaticeActive?.type === 'repeat'
                      ? alternaticeActive?.repeats_by_sets
                      : alternaticeActive?.time_by_sets}
                  </Text.BodyBold>
                  <Text style={{ color: '#3479F6' }}>
                    {alternaticeActive?.type === 'repeat' ? 'reps' : 'segundos'}
                  </Text>
                </Box>
              </Column>
            </Row>
          ) : (
            <Row style={{ gap: 8 }} alignItems="center" px={20} pt={16} py={8}></Row>
          )}
          <CommandsPlayer
            toAlternatives={() => {
              variant === 'itemPlayer' && onCallBack!('close')
              goToTrainingViews('exercise-alternatives')
            }}
            toAdditionalInfo={() => {
              variant === 'itemPlayer' && onCallBack!('close')
              goToTrainingViews('exercise-aditional_info')
            }}
            isPlay={isTraining}
            isResting={isResting}
            handlePlayer={manageTrainingProcess}
            handleReset={handleReset}
            variant={variant}
            restTime={restTime}
          />
          {variant === 'itemPlayer' && nextItem && nextItem?.exercise && (
            <Box px={10}>
              <ItemList
                restTime={0}
                round={nextItem.round!}
                exercise={nextItem?.exercise!}
                isCommandsPlayer
                variant={variant}
              />
            </Box>
          )}
        </Box>
      </Box>
      {variant === 'listPlayer' && <AbsoluteGradientBox />}
    </Box>
  )
}
