import {
  Absolute,
  Box,
  GradientBox,
  addAlphaToColor,
  shadows,
  switchColor,
} from '@Evolui/design-system'
import { useColorScheme } from '@Evolui/contexts'
import { useContext, useEffect, useMemo } from 'react'
import { ItemList } from '@Evolui/components/atoms/ItemList'
import { TrainingContext } from '@Evolui/contexts/TrainingContextProps'
import { CommandsPlayer } from './CommandsPlayer'
import { handlePlayer } from '../lib/handlePlayer'
import useTrainingData from '../hook/useTrainingData'
import { ActionsPlayer } from '../type'

export const ActionsPlayerCommands = ({
  onCallBack,
}: {
  onCallBack: (action: ActionsPlayer) => void
}) => {
  const { colorScheme } = useColorScheme()
  const { trainingData, setTrainingData } = useContext(TrainingContext)
  const { itemActivated } = useTrainingData(trainingData)

  useEffect(() => {
    console.log(
      '\n[itemActivated]',
      itemActivated?.data,
      '\n[is_done?]',
      itemActivated?.data?.is_done,
      '\n[category]',
      itemActivated?.category
    )
  }, [itemActivated])

  return (
    <Box width={'100%'} mb={16}>
      <Box width={'100%'} zIndex={1} px={20}>
        {itemActivated?.data && (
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
              data={itemActivated.data}
              isActiveItem={itemActivated.data?.is_active}
              isCommandsPlayer
            />
            <CommandsPlayer
              isPlay={itemActivated.data?.is_active!}
              handlePlayer={(action) => {
                onCallBack(action)
                handlePlayer(itemActivated, action, trainingData, setTrainingData)
              }}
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
