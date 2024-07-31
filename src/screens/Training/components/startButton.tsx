import { TrainingData } from '@Evolui/api/training/type'
import { ButtonAtom } from '@Evolui/components/atoms/button'
import { useColorScheme } from '@Evolui/contexts'
import { TrainingContext } from '@Evolui/contexts/TrainingContextProps'
import {
  Absolute,
  Box,
  Button,
  GradientBox,
  addAlphaToColor,
  switchColor,
} from '@Evolui/design-system'
import { router } from 'expo-router'
import { useCallback, useContext } from 'react'

export const StartButton = (dataTR: TrainingData | null) => {
  const { colorScheme } = useColorScheme()
  const { setTrainingData } = useContext(TrainingContext)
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
          ...newDataTR,
        },
      })
      navigateToDetails()
    }
  }
  return (
    <Box width={'100%'}>
      <Box width={'100%'} px={20} mb={8} zIndex={1}>
        <ButtonAtom onPress={() => handleStartTraining(dataTR!)} style={{ width: '100%' }}>
          Começar
        </ButtonAtom>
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
  )
}
