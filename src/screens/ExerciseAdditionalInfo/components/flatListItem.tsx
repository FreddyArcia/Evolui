import { TableRowStructure } from './tableRowStructure'
import { Box, Input, Text, switchColor } from '@Evolui/design-system'
import { SetsData } from '@Evolui/api/firestore/records/type'
import { useState } from 'react'
import { useColorScheme } from '@Evolui/contexts'

export const FlatListItem = ({
  item,
  index,
  onCallBack,
}: {
  item: SetsData
  index: number
  onCallBack: (itemData: SetsData) => void
}) => {
  const { colorScheme } = useColorScheme()

  const defaultValue = { id: item.id, size: item.size, repit: item.repit }
  const [itemData, setItemData] = useState(defaultValue)

  return (
    <TableRowStructure
      columnsData={[
        <Text.Body>{index + 1}</Text.Body>,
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
          <Input
            type="text"
            fontSize="sm"
            textAlign="center"
            placeholder="00"
            defaultValue={itemData.size ? String(itemData.size) : undefined}
            style={{ maxWidth: 40, height: 30, flex: 1 }}
            onChange={(event) => {
              const value = event.nativeEvent.text
              setItemData((prev) => {
                onCallBack({ ...prev, size: Number(value) })
                return { ...prev, size: Number(value) }
              })
            }}
          />
          <Text.Body>kg</Text.Body>
        </Box>,
        <Box
          style={{
            display: 'flex',
            alignItems: 'center',
            flexDirection: 'row',
            backgroundColor: switchColor(colorScheme, 'field_primary_bg'),
            borderRadius: 8,
            paddingHorizontal: 16
          }}
        >
          <Input
            type="text"
            fontSize="sm"
            textAlign="center"
            placeholder="00"
            defaultValue={itemData.repit ? String(itemData.repit) : undefined}
            style={{ maxWidth: 40, height: 30, flex: 1 }}
            onChange={(event) => {
              const value = event.nativeEvent.text
              setItemData((prev) => {
                console.log(value)
                onCallBack({ ...prev, repit: Number(value) })
                return { ...prev, repit: Number(value) }
              })
            }}
          />
        </Box>,
      ]}
    />
  )
}
