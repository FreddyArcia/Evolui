import { KeyboardAwareScrollView } from '@Evolui/components'
import { useColorScheme } from '@Evolui/contexts'
import { Box, Spacer, Text, addAlphaToColor, switchColor } from '@Evolui/design-system'
import { Dimensions, View } from 'react-native'
import { useEffect, useState } from 'react'
import { useExerciseHistory } from '../hooks/useExerciseHistory'
import { TableRowStructure } from './tableRowStructure'
import { RecordData } from '@Evolui/api/firestore/records/type'
import { FlashList } from '@shopify/flash-list'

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
    return
  }

  return (
    <View>
      <Box height={height / 1.325} minHeight={65}>
        <FlashList
          data={history}
          estimatedItemSize={height / 1.325}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => (
            <Box key={index + 1} style={{ paddingHorizontal: 20, paddingBottom: 24 }}>
              <Box
                style={{
                  gap: 8,
                  borderRadius: 12,
                  backgroundColor: addAlphaToColor(switchColor(colorScheme, 'body_primary_bg')),
                  paddingHorizontal: 16,
                  paddingVertical: 16,
                }}
              >
                <Box>
                  <Text.CaptionBold>
                    {item.date.split('-')[2]}/{item.date.split('-')[1]}/{item.date.split('-')[0]}
                  </Text.CaptionBold>
                </Box>
                <Box style={{ gap: 8, width: '100%' }}>
                  <TableRowStructure
                    columnsData={[
                      { flex: 3, node: <Text.Body>Set</Text.Body> },
                      { flex: 4, node: <Text.Body>Carga</Text.Body> },
                      { flex: 4, node: <Text.Body>Repetições</Text.Body> },
                    ]}
                  />
                  {item.sets.map((set, sIndx) => (
                    <TableRowStructure
                      key={index + 1 + sIndx + 1}
                      columnsData={[
                        { flex: 3, node: <Text.Body>{sIndx + 1}</Text.Body> },
                        { flex: 4, node: <Text.Body>{set.size} Kg</Text.Body> },
                        { flex: 4, node: <Text.Body>{set.repit}</Text.Body> },
                      ]}
                    />
                  ))}
                </Box>
              </Box>
            </Box>
          )}
        />
      </Box>
    </View>
  )
}
