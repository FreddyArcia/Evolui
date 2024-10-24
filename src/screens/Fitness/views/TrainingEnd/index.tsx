import { TrainingContext } from '@Evolui/contexts/TrainingContextProps'
import { Absolute, Box, Column, Row, Spacer, Text } from '@Evolui/design-system'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import { useContext } from '@Evolui/hooks'
import { Image, Pressable } from 'react-native'
import { finalTrainingCup, finalTrainingIcons, finalTrainingStarts } from '@Evolui/constants'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'
import { LogoEvolui } from 'assets/icons/general/logoEvolui'
import { IconAtom } from '@Evolui/components/atoms'

export const TrainingEndScreen = () => {
  const today = new Date()
  const options: Intl.DateTimeFormatOptions = { day: '2-digit', month: 'short', year: 'numeric' }
  const newToday = today.toLocaleDateString('en-GB', options)
  const { stagesData } = useContext(TrainingContext)

  const { goToHomeViews } = useNavigateTo()

  if (!stagesData.generalData) {
    return
  }

  const StartsData = [
    { size: 16, color: '#ffffff' },
    { size: 30, color: '#F7CF83' },
    { size: 16, color: '#ffffff' },
  ]

  return (
    <StandardView topColor="body_secondary_bg">
      <Column>
        <Column flex={1} justifyContent="center" p={40} pb={0}>
          <Spacer y={31}></Spacer>
          <LogoEvolui color="#ffffff" size={83} />
        </Column>
        <Column flex={1} justifyContent="center" p={40} pb={0} style={{ gap: 16 }}>
          <Text.H2Bold textAlign="center" style={{ textAlign: 'center' }}>
            TREINO COMPLETO
          </Text.H2Bold>
          <Row style={{ width: 74, gap: 4 }}>
            <Column style={{ width: 16 }}>
              <IconAtom name="start" color={'#ffffff'} size={16} />
            </Column>
            <Column style={{ width: 30 }}>
              <IconAtom name="start" color={'#F7CF83'} size={30} />
            </Column>
            <Column style={{ width: 16 }}>
              <IconAtom name="start" color={'#ffffff'} size={16} />
            </Column>
          </Row>
        </Column>
      </Column>

      <Text.H4Bold textAlign="center">{stagesData.generalData.Name}</Text.H4Bold>
      {/* <Text.H4 textAlign="center">
            Semana {stagesData.generalData.training_data!.weeks} - Dia{' '}
            {stagesData.generalData.training_data!.days}
          </Text.H4> ESTO ES PARA PROGRAMAS*/}
      <Spacer y={32}></Spacer>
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
      <Spacer y={56}></Spacer>
      <Row justifyContent="space-between">
        <Column>
          <Text.H4Bold>{stagesData.formattedTime} min</Text.H4Bold>
          <Text.H5>tempo total</Text.H5>
        </Column>
        <Column>
          <Text.H4Bold>{newToday}</Text.H4Bold>
          <Text.H5>data</Text.H5>
        </Column>
      </Row>
      <Spacer y={56}></Spacer>
      <Row justifyContent="center">
        <Pressable onPress={() => goToHomeViews({ subView: 'home' })}>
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
        <Pressable onPress={() => goToHomeViews({ subView: 'home' })}>
          <Text.H5 style={{}}>Ignorar</Text.H5>
        </Pressable>
      </Row>
    </StandardView>
  )
}
