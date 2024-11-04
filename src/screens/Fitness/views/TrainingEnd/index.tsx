import { TrainingContext } from '@Evolui/contexts/TrainingContextProps'
import { Absolute, Box, Column, Row, Spacer, Text } from '@Evolui/design-system'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import { useContext } from '@Evolui/hooks'
import { Dimensions, Image, Pressable } from 'react-native'
import {
  finalTrainingCup,
  finalTrainingIcons,
  finalTrainingStarts,
  imgBackEbd,
} from '@Evolui/constants'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'
import { LogoEvolui } from 'assets/icons/general/logoEvolui'
import { IconAtom } from '@Evolui/components/atoms'

export const TrainingEndScreen = () => {
  const { height } = Dimensions.get('screen')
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
      <Column
        alignItems="center"
        justifyContent="center"
        style={{ height: height / 2, overflow: 'hidden' }}
      >
        <Absolute top={0} width={'100%'} height={'100%'}>
          <Image
            resizeMethod="resize"
            resizeMode="cover"
            source={imgBackEbd}
            style={{ width: '100%', height: '120%', objectFit: 'cover' }}
          />
        </Absolute>
        <Absolute width={'100%'} height={'100%'}>
          <Column width={'100%'} height={'100%'} alignItems="center" justifyContent="center">
            <Column flex={1} justifyContent="center">
              <LogoEvolui color="#ffffff" size={83} />
            </Column>
            <Column flex={1} justifyContent="center" alignItems="center" style={{ gap: 16 }}>
              <Text.H2Bold textAlign="center" style={{ textAlign: 'center', color: '#ffffff' }}>
                TREINO COMPLETO
              </Text.H2Bold>
              <Row style={{ width: 74, gap: 4 }} alignItems="flex-end">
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
        </Absolute>
      </Column>
      <Column p={40} style={{gap: 28}}>
        <Row justifyContent="space-between">
          <Column>
            <Text.H5Bold>Treino diário</Text.H5Bold>
            <Text.H4Bold>{stagesData.generalData.Name}</Text.H4Bold>
          </Column>
        </Row>
        <Row justifyContent="space-between">
          <Column>
            <Text.H4Bold>{stagesData.formattedTime} min</Text.H4Bold>
            <Text.H5>TEMPO TOTAL</Text.H5>
          </Column>
          <Column>
            <Text.H4Bold>{newToday}</Text.H4Bold>
            <Text.H5>DATA</Text.H5>
          </Column>
        </Row>
      </Column>
      <Spacer y={16}></Spacer>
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
