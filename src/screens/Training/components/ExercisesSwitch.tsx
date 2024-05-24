import { Box, Text, switchColor } from '@Evolui/design-system'
import { TrainingData } from '@Evolui/api/training/type'
import { Platform, Switch } from 'react-native'
import { useState } from 'react'
import { AccordionList } from './TrainingList'
import { useColorScheme } from '@Evolui/contexts'

export const ExercisesSwitch = ({
  data,
  onCallback,
}: {
  data: TrainingData
  onCallback: (title: 'warm_ups' | 'stretchings' | 'trainings', status: boolean) => void
}) => {
  const isWeb = Platform.OS === 'web'
  const [warmUp, setWarmUp] = useState(true)
  const [stretching, setStretching] = useState(true)
  const { colorScheme } = useColorScheme()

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
                  thumbColor={
                    warmUp
                      ? switchColor(colorScheme, 'body_primary_text')
                      : switchColor(colorScheme, 'body_secondary_bg')
                  }
                  trackColor={{
                    false: switchColor(colorScheme, 'body_secondary_bg'),
                    true: switchColor(colorScheme, 'body_primary_border'),
                  }}
                  value={warmUp}
                  {...(isWeb
                    ? {
                        onValueChange: () => {
                          setWarmUp(!warmUp)
                          onCallback('warm_ups', !warmUp)
                        },
                      }
                    : {
                        onChange: () => {
                          setWarmUp(!warmUp)
                          onCallback('warm_ups', !warmUp)
                        },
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
                  thumbColor={switchColor(colorScheme, 'body_primary_text')}
                  trackColor={{
                    false: switchColor(colorScheme, 'body_primary_border'),
                    true: switchColor(colorScheme, 'body_primary_border'),
                  }}
                  value={stretching}
                  {...(isWeb
                    ? {
                        onValueChange: () => {
                          setStretching(!stretching)
                          onCallback('stretchings', !stretching)
                        },
                      }
                    : {
                        onChange: () => {
                          setStretching(!stretching)
                          onCallback('stretchings', !stretching)
                        },
                      })}
                />
              </Box>
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  )
}
