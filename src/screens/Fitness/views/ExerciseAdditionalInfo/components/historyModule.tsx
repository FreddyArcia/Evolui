import { StagesDataStorePlayer, useColorScheme } from '@Evolui/contexts'
import { Box, Text, addAlphaToColor, switchColor } from '@Evolui/design-system'
import { Dimensions, View } from 'react-native'
import { useEffect, useState } from 'react'
import { useExerciseHistory } from '../hooks/useExerciseHistory'
import { TableRowStructure } from './tableRowStructure'
import { FlashList } from '@shopify/flash-list'
import { GetHistoriesData } from '@Evolui/api/firestore/fitness/records/type'
import { decodeData } from '@Evolui/utils/decodeData'

export const HistoryModule = ({ history }: { history: GetHistoriesData[] | null }) => {
  const { colorScheme } = useColorScheme()
  const { height } = Dimensions.get('window')

  useEffect(() => {
    console.log('[history]', history)
  }, [history])

  if (!history || !Array.isArray(history[0].sets)) {
    return
  }

  return (
    <View>
      <Box height={height / 1.325} minHeight={65}>
        {history.map((item, index) => {
          return (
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
                  <Text.CaptionBold>{decodeData(item.date).uxDate}</Text.CaptionBold>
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
                        { flex: 4, node: <Text.Body>{set.weight} Kg</Text.Body> },
                        { flex: 4, node: <Text.Body>{set.hits}</Text.Body> },
                      ]}
                    />
                  ))}
                </Box>
              </Box>
            </Box>
          )
        })}
        {/* <FlashList
          data={history}
          estimatedItemSize={height / 1.325}
          renderItem={({ item, index }) => {
            return (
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
                    <Text.CaptionBold>{decodeData(item.date).uxDate}</Text.CaptionBold>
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
                          { flex: 4, node: <Text.Body>{set.weight} Kg</Text.Body> },
                          { flex: 4, node: <Text.Body>{set.hits}</Text.Body> },
                        ]}
                      />
                    ))}
                  </Box>
                </Box>
              </Box>
            )
          }}
        /> */}
      </Box>
    </View>
  )
}
