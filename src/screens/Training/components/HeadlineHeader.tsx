import { Box, Icon, Text } from '@Evolui/design-system'
import { TrainingData } from '@Evolui/api/training/type'
import { useMemo } from 'react'

export const HeadlineHeader = (data: TrainingData) => {
  const trainingData = useMemo(()=>(data?.training_data), [data])
  const handleDifficultyLevel = (item: number) => {
    const level = trainingData.difficulty_level
    return level >= item
  }
  return (
    <Box px={6} py={8} width={'100%'} style={{ gap: 16 }}>
      <Box width={'100%'} style={{ gap: 4 }}>
        <Text.H2>{data?.title}</Text.H2>
        <Text.Body>
          Semana {trainingData.weeks}, dia {trainingData.days} •{' '}
          {data?.program_name}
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
            backgroundColor: 'white', // aqui themecolor
            borderRadius: 50,
          }}
          p={2}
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
            backgroundColor: 'white', // aqui themecolor
            borderRadius: 50,
          }}
          p={2}
          flexDirection="row"
          alignItems="center"
        >
          <Text.Caption>Nível</Text.Caption>
          <Box flexDirection="row" style={{ gap: 4 }}>
            <Icon name="checkbox-blank-circle-fill" size={16} color={handleDifficultyLevel(1) ?'alpha.black.50' : 'alpha.black.20'} />
            <Icon name="checkbox-blank-circle-fill" size={16} color={handleDifficultyLevel(2) ?'alpha.black.50' : 'alpha.black.20'} />
            <Icon name="checkbox-blank-circle-fill" size={16} color={handleDifficultyLevel(3) ?'alpha.black.50' : 'alpha.black.20'} />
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
