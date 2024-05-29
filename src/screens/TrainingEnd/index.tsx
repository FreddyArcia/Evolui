import { TrainingContext } from '@Evolui/contexts/TrainingContextProps'
import { Absolute, Box, Column, Row, Spacer, Text } from '@Evolui/design-system'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import { useCallback, useContext } from '@Evolui/hooks'
import { Image, Pressable } from 'react-native'
import { finalTrainingCup, finalTrainingIcons, finalTrainingStarts } from '@Evolui/constants'
import { router } from 'expo-router'

export const TrainingEndScreen = () => {
  const today = new Date()
  const options: Intl.DateTimeFormatOptions = { day: '2-digit', month: 'short', year: 'numeric' }
  const newToday = today.toLocaleDateString('en-GB', options)
  const { trainingData } = useContext(TrainingContext)

  const navigateToTrainigEnd = useCallback(() => {
    router.navigate({
      pathname: 'training',
    })
  }, [])
  
  if (!trainingData.generalData) {
    return
  }
  return (
    <StandardView topColor="body_secondary_bg">
      <Box p={60}>
        <Box>
          <Text.H1Bold textAlign="center">evolui</Text.H1Bold>
          <Spacer y={48}></Spacer>
          <Text.H2Bold textAlign="center">Treino completo!</Text.H2Bold>
          <Spacer y={8}></Spacer>
          <Text.H4Bold textAlign="center">{trainingData.generalData.title}</Text.H4Bold>
          <Text.H4 textAlign="center">
            Semana {trainingData.generalData.training_data.weeks} - Dia{' '}
            {trainingData.generalData.training_data.days}
          </Text.H4>
          <Spacer y={60}></Spacer>
          <Box width={'100%'} height={230} alignItems="center" justifyContent="center">
            <Absolute>
              <Image
                resizeMethod="resize"
                resizeMode="cover"
                source={finalTrainingCup}
                style={{ width: 100, height: 100, objectFit: 'cover' }}
              />
            </Absolute>
            <Absolute>
              <Image
                resizeMethod="resize"
                resizeMode="cover"
                source={finalTrainingStarts}
                style={{ width: 230, height: 230, objectFit: 'cover' }}
              />
            </Absolute>
          </Box>
          <Spacer y={60}></Spacer>
          <Row justifyContent="space-between">
            <Column>
              <Text.H4Bold>{trainingData.formattedTime} min</Text.H4Bold>
              <Text.H5>tempo total</Text.H5>
            </Column>
            <Column>
              <Text.H4Bold>{newToday}</Text.H4Bold>
              <Text.H5>data</Text.H5>
            </Column>
          </Row>
          <Spacer y={60}></Spacer>
          <Row justifyContent="center">
            <Pressable onPress={navigateToTrainigEnd}>
              <Image
                resizeMethod="resize"
                resizeMode="cover"
                source={finalTrainingIcons}
                style={{ width: 110, height: 45, objectFit: 'contain' }}
              />
            </Pressable>
          </Row>
          <Spacer y={24}></Spacer>
          <Row justifyContent="center">
            <Pressable onPress={navigateToTrainigEnd}>
                <Text.H5 style={{}}>Ignorar</Text.H5>
            </Pressable>
          </Row>
        </Box>
      </Box>
    </StandardView>
  )
}
