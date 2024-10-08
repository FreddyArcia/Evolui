import { ProgramLevel, ProgramPopulate } from '@Evolui/api/strapi/programs/type'
import { IconAtom } from '@Evolui/components/atoms'
import { useColorScheme } from '@Evolui/contexts'
import { Box, Column, Row, switchColor, Text } from '@Evolui/design-system'
import { useEffect, useMemo } from 'react'
import { formaingTrainingXWeeks } from '../../libs/formaingTrainingXWeeks'
import { getTimeRange } from '../../libs/getTimeRange'

export const InfoBox = ({
  data,
  programSelected,
  selectedData
}: {
  data: ProgramPopulate
  selectedData: ProgramLevel | null
  programSelected: {
    selectedNivel: number
    selectedWeek: number
  } | null
}) => {
  const { colorScheme } = useColorScheme()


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
              <Text.Small style={{ textAlign: 'center', lineHeight: 17 }}>4-6</Text.Small>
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
                {programSelected?.selectedWeek} treinos
              </Text.Small>
            ) : (
              <Text.Small style={{ textAlign: 'center', lineHeight: 17 }}>3-5 treinos</Text.Small>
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
              <Text.Small style={{ textAlign: 'center', lineHeight: 17 }}>45-60 min</Text.Small>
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
                  : 'Todos os níveis'}
          </Text.Small>
        </Column>
      </Row>
    </Box>
  )
}
