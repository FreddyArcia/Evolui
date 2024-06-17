import {
  Absolute,
  Box,
  GradientBox,
  addAlphaToColor,
  shadows,
  switchColor,
} from '@Evolui/design-system'
import { useColorScheme } from '@Evolui/contexts'
import { useCallback, useContext, useEffect, useState } from 'react'
import { ItemList } from '@Evolui/components/atoms/ItemList'
import { TrainingContext } from '@Evolui/contexts/TrainingContextProps'
import { CommandsPlayer } from './CommandsPlayer'
import { handlePlayer } from '../lib/handlePlayer'
import useTrainingData from '../hook/useTrainingData'
import { ActionsPlayer } from '../type'
import { useCurrentTrainingState } from '../hook/useCurrentTrainingState'
import { isTrainingStateAtom, trainingStateAtom } from "@Evolui/store/training";
import { useAtom } from 'jotai'


export const ActionsPlayerCommands = ({
  handleReset,
}: {
  handleReset: () => void
}) => {
  const { colorScheme } = useColorScheme()
  const { trainingData, updateExerciseStatus } = useContext(TrainingContext)
  const trainingState = useCurrentTrainingState(trainingData);
  const { itemActivated } = useTrainingData(trainingData)
  const [isTraining, setIsTraining] = useAtom(isTrainingStateAtom);
  // const updateExerciseIndex = useUpdateExerciseIndex();
  const [,setTrainingState]  = useAtom(trainingStateAtom);
  // const updateStageIndex = useUpdateStageIndex();


  useEffect(()=>console.log("[isTraining]-> ",isTraining),[isTraining])

  const [restTime, setRestTime] = useState(0)
  const [isResting, setIsResting] = useState(false)
  const manageTrainingProcess = async (action: ActionsPlayer) => {
    console.log('[Action]', action)
    handlePlayer(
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
    })
  }

  return (
    <Box width={'100%'} mb={16}>
      <Box width={'100%'} zIndex={1} px={20}>
        {itemActivated?.exercise && (
          <Box
            style={{
              gap: 4,
              overflow: 'hidden',
              borderRadius: 12,
              borderColor: addAlphaToColor(switchColor(colorScheme, 'body_primary_border'), 10),
              backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
              borderWidth: 1,
            }}
            {...shadows['5']}
            width={'100%'}
            height={160}
            px={12}
            py={4}
          >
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
      <Absolute zIndex={0} bottom={-24} left={0} height={'120%'} width={'100%'}>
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
