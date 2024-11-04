import { ProgramLevel, ProgramPopulate } from '@Evolui/api/strapi/programs/type'
import { IconAtom } from '@Evolui/components/atoms'
import { useColorScheme } from '@Evolui/contexts'
import { Box, Column, Row, switchColor, Text } from '@Evolui/design-system'
import { useEffect, useMemo } from 'react'
import { formaingTrainingXWeeks } from '../../libs/formaingTrainingXWeeks'
import { getTimeRange } from '../../libs/getTimeRange'
import { getOverallTimeRange } from '../../libs/getOverallTimeRange'
import { getWeeksRange } from '../../libs/getWeeksRange'
import { getTrainingDaysRange } from '../../libs/getTrainingDaysRange'
import { getTrainingDaysRangeFromLevel } from '../../libs/getTrainingDaysRangeFromLevel'
import { ProgramSelected } from '../../hooks/useProgramDetails'

export const InfoBox = ({
  data,
  programSelected,
  selectedData,
  nivels
}: {
  nivels: number[]
  data: ProgramPopulate
  selectedData: ProgramLevel | null
  programSelected: ProgramSelected | null
}) => {
  const { colorScheme } = useColorScheme()

  function getLabel(arr: number[]): string {
    const [a, b, c] = arr;
    const key = `${a}${b}${c}`;
  
    switch (key) {
      case '000':
        return '---';
      case '100':
        return 'Iniciante';
      case '020':
        return 'Intermédio';
      case '003':
        return 'Avançado';
      case '120':
        return 'Iniciante e Intermédio';
      case '103':
        return 'Iniciante e Avançado';
      case '023':
        return 'Intermédio e Avançado';
      case '123':
        return 'Todos os níveis';
      default:
        return 'Todos os níveis'; // Caso por defecto
    }
  }

  return (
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
          <Box style={{ gap: 0 }}>
            {selectedData ? (
              <Text.Small style={{ textAlign: 'center', lineHeight: 17 }}>
                {selectedData.Week.length}
              </Text.Small>
            ) : (
              <Text.Small style={{ textAlign: 'center', lineHeight: 17 }}>
                {getWeeksRange(data)}
              </Text.Small>
            )}
            <Text.Small style={{ textAlign: 'center', lineHeight: 17 }}>Semanas</Text.Small>
          </Box>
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
          <Box>
            {selectedData ? (
              <Text.Small style={{ textAlign: 'center', lineHeight: 17 }}>
                {getTrainingDaysRangeFromLevel(selectedData)} treinos
              </Text.Small>
            ) : (
              <Text.Small style={{ textAlign: 'center', lineHeight: 17 }}>
                {getTrainingDaysRange(data)} treinos
              </Text.Small>
            )}
            <Text.Small style={{ textAlign: 'center', lineHeight: 17 }}>por semana</Text.Small>
          </Box>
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
          <Box>
            {selectedData ? (
              <Text.Small style={{ textAlign: 'center', lineHeight: 17 }}>
                {getTimeRange(selectedData.Week)} min
              </Text.Small>
            ) : (
              <Text.Small style={{ textAlign: 'center', lineHeight: 17 }}>
                {getOverallTimeRange(data)} min
              </Text.Small>
            )}
            <Text.Small style={{ textAlign: 'center', lineHeight: 17 }}>cada treino</Text.Small>
          </Box>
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
          <Text.Small style={{ textAlign: 'center' }}>
            {programSelected?.selectedNivel === 1
              ? 'Iniciante'
              : programSelected?.selectedNivel === 2
                ? 'Intermédio'
                : programSelected?.selectedNivel === 3
                  ? 'Avançado'
                  : getLabel(nivels)}
          </Text.Small>
        </Column>
      </Row>
    </Box>
  )
}
