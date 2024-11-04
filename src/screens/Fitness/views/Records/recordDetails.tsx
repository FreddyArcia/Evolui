import { LandingHeader } from '@Evolui/components'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import { Box, Column, Icon, Row, Spacer, switchColor, Text } from '@Evolui/design-system'
import { useColorScheme } from '@Evolui/contexts'
import { useEffect, useState } from 'react'
import { getRecordsByExerciseUuid } from '@Evolui/api/firestore/fitness/records'
import { useAtom } from 'jotai'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { RecordsData } from '@Evolui/api/firestore/fitness/records/type'
import { FlashList } from '@shopify/flash-list'
import { decodeData } from '@Evolui/utils/decodeData'
import { updateGoalsRecords } from '@Evolui/api/firestore/fitness/records/libs/updateGoalsRecords'

export const RercordDetailsView = ({ exercise_uuid }: { exercise_uuid: string }) => {
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)
  const [recordsData, setRecoudsData] = useState<RecordsData | null>(null)
  const { colorScheme } = useColorScheme()

  const handleGetRecords = async () => {
    await updateGoalsRecords({ user_uuid: appStore?.user?.user_uuid!, exercise_uuid })
    const response = await getRecordsByExerciseUuid(appStore?.user?.user_uuid!, exercise_uuid)
    setRecoudsData(response![0])
  }

  useEffect(() => {
    handleGetRecords()
  }, [exercise_uuid])

  useEffect(() => {
    console.log('[recordsData?.goals_records]', recordsData?.goals_records)
  }, [recordsData])

  return (
    <StandardView
      topColor="body_secondary_bg"
      style={{ backgroundColor: switchColor(colorScheme, 'body_secondary_bg') }}
    >
      <LandingHeader
        bkIcon={false}
        title={<Text.H3Bold textAlign="center">Tipo de exercício</Text.H3Bold>}
      />
      <Spacer y={8} />
      <Box p={16} style={{ gap: 16 }}>
        <Box style={{ gap: 8 }}>
          {recordsData?.goals_records ? (
            <FlashList
              data={recordsData?.goals_records}
              estimatedItemSize={320}
              renderItem={({ item, index }) => (
                <Box
                  key={index + 1}
                  p={12}
                  px={16}
                  style={{
                    backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
                    borderRadius: 12,
                    marginBottom: 16,
                  }}
                >
                  <Row
                    justifyContent="space-between"
                    alignItems="center"
                    style={{ flexWrap: 'wrap', gap: 8 }}
                  >
                    <Column>
                      <Text.Body>{item.weight} Kg</Text.Body>
                    </Column>
                    <Column>
                      <Text.Body>x{item.hits} reps</Text.Body>
                    </Column>
                    {item.date && (
                      <Column style={{ width: '100%' }}>
                        <Text.Caption style={{ color: '#94908A' }}>
                          {decodeData(item.date).uxDate}
                        </Text.Caption>
                      </Column>
                    )}
                  </Row>
                </Box>
              )}
            />
          ) : (
            <Text>No Data!</Text>
          )}
        </Box>
      </Box>
    </StandardView>
  )
}
