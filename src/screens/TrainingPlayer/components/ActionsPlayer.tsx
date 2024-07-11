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

export const ActionsPlayerCommands = ({ handleReset }: { handleReset: () => void }) => {
  const { colorScheme } = useColorScheme()
  const { trainingData, updateExerciseStatus } = useContext(TrainingContext)

  const trainingState = useCurrentTrainingState(trainingData)
  const { itemActivated } = useTrainingData(trainingData)
  const [isTraining, setIsTraining] = useAtom(isTrainingStateAtom)
  const [, setTrainingState] = useAtom(trainingStateAtom)

  // useEffect(() => console.log('[isTraining]-> ', isTraining), [isTraining])

  const [restTime, setRestTime] = useState(0)
  const [isResting, setIsResting] = useState(false)
  const manageTrainingProcess = async (action: ActionsPlayer) => {
    handlePlayer(action, trainingState, updateExerciseStatus, setIsTraining, setTrainingState).then(
      ({ initiateRest }) => {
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
      }
    )
  }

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
