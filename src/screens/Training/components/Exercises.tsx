import { Box, Text } from '@Evolui/design-system'
import { TrainingData } from '@Evolui/api/training/type'
import { Platform, Switch } from 'react-native'
import { useState } from 'react'
import { AccordionList } from './AccordionList'

export const Exercises = (data: TrainingData) => {
  const isWeb = Platform.OS === 'web'
  const [warmUp, setWarmUp] = useState(true)
  const [stretching, setStretching] = useState(true)

  return (
    <Box>
      <Box px={20} py={24} width={'100%'} style={{ gap: 16 }}>
        <Box style={{ gap: 8 }}>
          <Text.H5Bold>Exercícios</Text.H5Bold>
        </Box>
        <Box style={{ gap: 16 }}>
          {data.training_stages.warm_ups && (
            <Box flexDirection="row" alignItems="center" justifyContent="space-between">
              <Box style={{ gap: 8 }}>
                <Text.Body>Incluir aquecimento</Text.Body>
              </Box>
              <Box>
                <Switch
                  value={warmUp}
                  {...(isWeb
                    ? {
                        onValueChange: () => setWarmUp(!warmUp),
                      }
                    : {
                        onChange: () => setWarmUp(!warmUp),
                      })}
                />
              </Box>
            </Box>
          )}
          {data.training_stages.stretchings && (
            <Box flexDirection="row" alignItems="center" justifyContent="space-between">
              <Box style={{ gap: 8 }}>
                <Text.Body>Incluir alongamentos</Text.Body>
              </Box>
              <Box>
                <Switch
                  value={stretching}
                  {...(isWeb
                    ? {
                        onValueChange: () => setStretching(!stretching),
                      }
                    : {
                        onChange: () => setStretching(!stretching),
                      })}
                />
              </Box>
            </Box>
          )}
        </Box>
      </Box>
      {warmUp && data.training_stages.warm_ups && (
        <AccordionList title="Aquecimento" data={data.training_stages.warm_ups} />
      )}
      {stretching && data.training_stages.stretchings && (
        <AccordionList title="Alongamentos" data={data.training_stages.stretchings} />
      )}
    </Box>
  )
}
