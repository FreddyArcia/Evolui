import { TableRowStructure } from './tableRowStructure'
import { Box, InputOld, Text, switchColor } from '@Evolui/design-system'
import { SetsData } from '@Evolui/api/firestore/records/type'
import { useState } from 'react'
import { useColorScheme } from '@Evolui/contexts'
import { HistoriesSets } from '@Evolui/api/firestore/fitness/records/type'

export const FlatListItem = ({
  item,
  index,
  onCallBack,
}: {
  item: HistoriesSets
  index: number
  onCallBack: (itemData: HistoriesSets) => void
}) => {
  const { colorScheme } = useColorScheme()

  const defaultValue = { id: item.id, weight: item.weight, hits: item.hits }
  const [itemData, setItemData] = useState(defaultValue)

  const column2 = (
    <Box
      style={{
        display: 'flex',
        alignItems: 'center',
        flexDirection: 'row',
        backgroundColor: switchColor(colorScheme, 'field_primary_bg'),
        borderRadius: 8,
        paddingRight: 16,
      }}
    >
      <InputOld
        type="text"
        fontSize="sm"
        textAlign="center"
        placeholder="00"
        defaultValue={itemData.weight ? String(itemData.weight) : undefined}
        style={{ maxWidth: 40, height: 30, flex: 1 }}
        onChange={(event) => {
          const value = event.nativeEvent.text
          setItemData((prev) => {
            onCallBack({ ...prev, weight: Number(value) })
            return { ...prev, size: Number(value) }
          })
        }}
      />
      <Text.Body>kg</Text.Body>
    </Box>
  )
  const column3 = (
    <Box
      style={{
        display: 'flex',
        alignItems: 'center',
        flexDirection: 'row',
        backgroundColor: switchColor(colorScheme, 'field_primary_bg'),
        borderRadius: 8,
        paddingHorizontal: 16,
      }}
    >
      <InputOld
        type="text"
        fontSize="sm"
        textAlign="center"
        placeholder="00"
        defaultValue={itemData.hits ? String(itemData.hits) : undefined}
        style={{ maxWidth: 40, height: 30, flex: 1 }}
        onChange={(event) => {
          const value = event.nativeEvent.text
          setItemData((prev) => {
            console.log(value)
            onCallBack({ ...prev, hits: Number(value) })
            return { ...prev, repit: Number(value) }
          })
        }}
      />
    </Box>
  )

  return (
    <TableRowStructure
      columnsData={[
        { flex: 3, node: <Text.Body>{index + 1}</Text.Body> },
        { flex: 4, node: column2 },
        { flex: 4, node: column3 },
      ]}
    />
  )
}
