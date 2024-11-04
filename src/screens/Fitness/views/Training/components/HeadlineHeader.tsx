import { Box, Icon, Row, Spacer, Text, addAlphaToColor, switchColor } from '@Evolui/design-system'
import { useMemo } from 'react'
import { useColorScheme } from '@Evolui/contexts'
import { TrainingIsolatedPopulate, TrainingLevel } from '@Evolui/api/strapi/training-isolateds/type'

export const HeadlineHeader = (data: TrainingIsolatedPopulate) => {
  const { colorScheme } = useColorScheme()

  const trainingData = useMemo(() => data.attributes, [data])

  const handleLevelColor = (level: TrainingLevel) => {
    if (trainingData.Level === 'Avançado') {
      return switchColor(colorScheme, 'body_primary_text')
    } else if (trainingData.Level === 'Intermédio') {
      if (level === 'Iniciante' || level === 'Intermédio') {
        return switchColor(colorScheme, 'body_primary_text')
      }
    } else if (trainingData.Level === 'Iniciante') {
      if (level === 'Iniciante') {
        return switchColor(colorScheme, 'body_primary_text')
      }
    }
    return addAlphaToColor(switchColor(colorScheme, 'body_primary_text'), 40)
  }

  return (
    <Box px={16} pt={24} width={'100%'} style={{ gap: 8 }}>
      <Box width={'100%'}>
        <Text.H2Bold>{trainingData.Name}</Text.H2Bold>
        <Text.Body>Semana (N Weeks), dia (N dai) • (Program Name)</Text.Body>
      </Box>
      <Box width={'100%'}>
        <Text.Body>
          {trainingData.createdBy.firstname} {trainingData.createdBy.lastname}
        </Text.Body>
      </Box>
      <Spacer y={0} />
      <Row width={'100%'} style={{ gap: 4 }} justifyContent="space-between">
        <Row
          style={{
            gap: 8,
            backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
            borderRadius: 24,
          }}
          px={8}
          py={4}
          alignItems="center"
        >
          <Icon name="time-line" size={20} />
          <Text.Caption style={{ lineHeight: 20, position: 'relative', top: 0 }}>
            {trainingData?.Time} min
          </Text.Caption>
        </Row>
        <Row
          style={{
            gap: 8,
            backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
            borderRadius: 50,
          }}
          px={8}
          py={4}
          alignItems="center"
        >
          <Text.Caption style={{ lineHeight: 20, position: 'relative', top: 0 }}>
            Nível
          </Text.Caption>
          <Row style={{ gap: 4 }}>
            <Icon
              name="checkbox-blank-circle-fill"
              size={16}
              color={handleLevelColor('Iniciante')}
            />
            <Icon
              name="checkbox-blank-circle-fill"
              size={16}
              color={handleLevelColor('Intermédio')}
            />
            <Icon
              name="checkbox-blank-circle-fill"
              size={16}
              color={handleLevelColor('Avançado')}
            />
          </Row>
        </Row>
      </Row>
    </Box>
  )
}
