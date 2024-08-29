import { Box, Text, switchColor } from '@Evolui/design-system'
import { TrainingData } from '@Evolui/api/training/type'
import { Platform, Switch } from 'react-native'
import { useMemo, useState } from 'react'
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

  const hasStretchings: boolean | undefined = useMemo(
    () => data.training_stages?.some((stage) => stage.category === 'stretchings'),
    []
  )
  const hasWarmUps: boolean | undefined = useMemo(
    () => data.training_stages?.some((stage) => stage.category === 'warm_ups'),
    []
  )
  if (!hasStretchings && !hasWarmUps ) {
    return;
  }
  return (
    <Box>
      <Box px={16} width={'100%'} style={{ gap: 16 }}>
        <Box style={{ gap: 8 }}>
          <Text.H4Bold>Exercícios</Text.H4Bold>
        </Box>
        <Box style={{ gap: 12 }}>
          {hasWarmUps && (
            <Box flexDirection="row" alignItems="center" justifyContent="space-between">
              <Box style={{ gap: 8 }}>
                <Text.Body>Incluir aquecimento</Text.Body>
              </Box>
              <Box>
                <Switch
                  thumbColor={
                    warmUp
                      ? switchColor(colorScheme, 'body_primary_bg')
                      : switchColor(colorScheme, 'body_secondary_bg')
                  }
                  trackColor={{
                    false: switchColor(colorScheme, 'body_secondary_bg'),
                    true: '#34C759',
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
          {hasStretchings && (
            <Box flexDirection="row" alignItems="center" justifyContent="space-between">
              <Box style={{ gap: 8 }}>
                <Text.Body>Incluir alongamentos</Text.Body>
              </Box>
              <Box>
                <Switch
                  thumbColor={
                    stretching
                      ? switchColor(colorScheme, 'body_primary_bg')
                      : switchColor(colorScheme, 'body_secondary_bg')
                  }
                  trackColor={{
                    false: switchColor(colorScheme, 'body_secondary_bg'),
                    true: '#34C759',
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
