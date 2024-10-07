import { LandingHeader } from '@Evolui/components'
import { useColorScheme } from '@Evolui/contexts'
import {
  Absolute,
  addAlphaToColor,
  Box,
  Column,
  GradientBox,
  Row,
  Spacer,
  switchColor,
  Text,
} from '@Evolui/design-system'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import { ActivityIndicator } from 'react-native'
import { ProgramHero } from '../../components/programs/programHero'
import { ProgramPopulate } from '@Evolui/api/strapi/programs/type'
import { Headline } from '../../components/programs/headline'
import { ButtonAtom, IconAtom } from '@Evolui/components/atoms'
import { useProgramDetails } from '../../hooks/useProgramDetails'

interface ProgramDetailsProps {
  program_uuid: string
}

export const ProgramDetailsView = ({ program_uuid }: ProgramDetailsProps) => {
  const { colorScheme } = useColorScheme()
  const { program, loading, height, presentBottomSheet, bottomSheet } =
    useProgramDetails(program_uuid)

  if (loading) {
    return (
      <StandardView
        topColor="body_secondary_bg"
        style={{ backgroundColor: switchColor(colorScheme, 'body_secondary_bg') }}
      >
        <Box style={{ height: height - 180 }} justifyContent="center" alignItems="center">
          <ActivityIndicator size={'large'} />
        </Box>
      </StandardView>
    )
  }

  if (!program || !program.attributes) {
    return (
      <StandardView
        topColor="body_secondary_bg"
        style={{ backgroundColor: switchColor(colorScheme, 'body_secondary_bg') }}
      >
        <LandingHeader title={<Text textAlign="center"></Text>} />
        <Box style={{ height: height - 180 }} justifyContent="center" alignItems="center">
          <ActivityIndicator size={'large'} />
        </Box>
      </StandardView>
    )
  }

  return (
    <StandardView
      cta={
        <>
          <Box p={16} zIndex={2}>
            <ButtonAtom onPress={presentBottomSheet}>Ver programa</ButtonAtom>
          </Box>
          <Absolute zIndex={1} bottom={-10} left={0} height={height - (height - 80)} width={'100%'}>
            <GradientBox
              height={'100%'}
              width={'100%'}
              colors={[
                addAlphaToColor(switchColor(colorScheme, 'body_secondary_bg'), 'transparent'),
                addAlphaToColor(switchColor(colorScheme, 'body_secondary_bg'), 90),
              ]}
            />
          </Absolute>
        </>
      }
      topColor="body_secondary_bg"
      style={{ backgroundColor: switchColor(colorScheme, 'body_secondary_bg') }}
    >
      <LandingHeader title={<Text textAlign="center"></Text>} />
      <ProgramHero {...(program as ProgramPopulate)} />
      <Headline {...(program as ProgramPopulate)} />
      <Box p={16}>
        <Row
          px={8}
          py={16}
          style={{
            backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
            borderRadius: 12,
            gap: 4,
          }}
          justifyContent="space-between"
        >
          <Column style={{ gap: 4 }} flex={1} alignItems="center">
            <Box
              alignItems="center"
              justifyContent="center"
              backgroundColor={'#F1F0ED'}
              borderRadius={8}
              style={{ width: 34, height: 34 }}
            >
              <IconAtom name="calendar-evolui" color="#67645E" size={24} />
            </Box>
            <Text.Small style={{ textAlign: 'center' }}>4-6 Semanjas</Text.Small>
          </Column>
          <Column style={{ gap: 4 }} flex={1} alignItems="center">
            <Box
              alignItems="center"
              justifyContent="center"
              backgroundColor={'#F1F0ED'}
              borderRadius={8}
              style={{ width: 34, height: 34 }}
            >
              <IconAtom name="calendar-week-evolui" color="#67645E" size={24} />
            </Box>
            <Text.Small style={{ textAlign: 'center' }}>3-5 treinos por semana</Text.Small>
          </Column>
          <Column style={{ gap: 4 }} flex={1} alignItems="center">
            <Box
              alignItems="center"
              justifyContent="center"
              backgroundColor={'#F1F0ED'}
              borderRadius={8}
              style={{ width: 34, height: 34 }}
            >
              <IconAtom name="stopwatch-evolui" color="#67645E" size={24} />
            </Box>
            <Text.Small style={{ textAlign: 'center' }}>45-60 min cada treino</Text.Small>
          </Column>
          <Column style={{ gap: 4 }} flex={1} alignItems="center">
            <Box
              alignItems="center"
              justifyContent="center"
              backgroundColor={'#F1F0ED'}
              borderRadius={8}
              style={{ width: 34, height: 34 }}
            >
              <IconAtom name="dumbbells-evolui" color="#67645E" size={24} />
            </Box>
            <Text.Small style={{ textAlign: 'center' }}>Todos os níveis</Text.Small>
          </Column>
        </Row>
      </Box>

      <Box p={16}>
        <Text.H2Bold>Sobre</Text.H2Bold>
        <Text.Body>{program.attributes.Description}</Text.Body>
      </Box>

      <Spacer y={60} />
      {bottomSheet}
    </StandardView>
  )
}
