import { KeyboardAwareScrollView } from '@Evolui/components'
import { useColorScheme } from '@Evolui/contexts'
import { Box, Spacer, Text, addAlphaToColor, switchColor } from '@Evolui/design-system'
import { Dimensions, View } from 'react-native'
import { useEffect, useState } from 'react'
import { useExerciseHistory } from '../hooks/useExerciseHistory'
import { TableRowStructure } from './tableRowStructure'
import { RecordData } from '@Evolui/api/firestore/records/type'

export const HistoryModule = () => {
  const { colorScheme } = useColorScheme()
  const { height } = Dimensions.get('window')
  const { fetchExerciseHistory } = useExerciseHistory()
  const [history, setHistory] = useState<RecordData[] | null>(null)

  useEffect(() => {
    const loadHistory = async () => {
      const response = await fetchExerciseHistory()
      setHistory(response)
    }
    
    if (!history) {
      loadHistory()
    }
  }, [history])

  if (!history) {
    return;
  }

  return (
    <View style={[{ height: height - 230 }]}>
      <KeyboardAwareScrollView>
        <View style={{ gap: 32 }}>
          {history?.map((item, hIndx) => (
            <Box key={hIndx + 1} style={{ paddingHorizontal: 20 }}>
              <Box
                style={{
                  gap: 8,
                  borderRadius: 12,
                  backgroundColor: addAlphaToColor(
                    switchColor(colorScheme, 'body_secondary_bg'),
                    50
                  ),
                  paddingHorizontal: 16,
                  paddingVertical: 12,
                }}
              >
                <Box>
                  <Text.Body>{item.date}</Text.Body>
                </Box>
                <Box style={{ gap: 8 }}>
                  <TableRowStructure
                    columnsData={[<Text>Set</Text>, <Text>Carga</Text>, <Text>Repetições</Text>]}
                  />
                  {item.sets.map((set, sIndx) => (
                    <TableRowStructure
                      key={hIndx + 1 + sIndx + 1}
                      columnsData={[
                        <Text.Body>{sIndx + 1}</Text.Body>,
                        <Text.Body>{set.size} Kg</Text.Body>,
                        <Text.Body>{set.repit}</Text.Body>,
                      ]}
                    />
                  ))}
                </Box>
              </Box>
            </Box>
          ))}
          <Spacer y={0} />
        </View>
      </KeyboardAwareScrollView>
    </View>
  )
}
