import { Box, Icon, Text, addAlphaToColor, switchColor } from '@Evolui/design-system'
import { TrainingData } from '@Evolui/api/training/type'
import { useMemo } from 'react'
import { useColorScheme } from '@Evolui/contexts'

export const HeadlineHeader = (data: TrainingData) => {
  const { colorScheme } = useColorScheme()

  const trainingData = useMemo(() => data?.training_data, [data])
  const handleLevelColor = (level: number) => {
    if (trainingData.difficulty_level >= level) {
      return switchColor(colorScheme, 'body_primary_text')
    }
    return addAlphaToColor(switchColor(colorScheme, 'body_primary_text'), 40)
  }
  return (
    <Box px={16} py={24} width={'100%'} style={{ gap: 16 }}>
      <Box width={'100%'} style={{ gap: 4 }}>
        <Text.H2Bold>{data?.title}</Text.H2Bold>
        <Text.Body>
          Semana {trainingData.weeks}, dia {trainingData.days} • {data?.program_name}
        </Text.Body>
      </Box>
      <Box width={'100%'} style={{ gap: 4 }}>
        <Text.Body>{data?.trainer_name}</Text.Body>
      </Box>
      <Box width={'100%'} flexDirection="row" style={{ gap: 4 }} justifyContent="space-between">
        <Box
          style={{
            gap: 4,
            flex: 0,
            width: 'auto',
            backgroundColor: switchColor(colorScheme, 'body_secondary_bg'),
            borderRadius: 50,
          }}
          p={8}
          flexDirection="row"
          alignItems="center"
        >
          <Icon name="time-line" size={20} />
          <Text.Caption>{trainingData.time} min</Text.Caption>
        </Box>
        <Box
          style={{
            gap: 8,
            flex: 0,
            width: 'auto',
            backgroundColor: switchColor(colorScheme, 'body_secondary_bg'),
            borderRadius: 50,
          }}
          p={8}
          flexDirection="row"
          alignItems="center"
        >
          <Text.Caption>Nível</Text.Caption>
          <Box flexDirection="row" style={{ gap: 4 }}>
            <Icon name="checkbox-blank-circle-fill" size={16} color={handleLevelColor(1)} />
            <Icon name="checkbox-blank-circle-fill" size={16} color={handleLevelColor(2)} />
            <Icon name="checkbox-blank-circle-fill" size={16} color={handleLevelColor(3)} />
          </Box>
        </Box>
      </Box>
      <Box width={'100%'} style={{ gap: 4 }}>
        <Text.H3>Descrição</Text.H3>
        <Text.Body>{data?.description}</Text.Body>
      </Box>
    </Box>
  )
}
