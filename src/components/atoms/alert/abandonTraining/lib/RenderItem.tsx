import { Pressable } from 'react-native'
import { DataList } from '..'
import { Text } from '@Evolui/design-system'
export const RenderItem = ({
  item,
  selectedItem,
  onCallBack,
}: {
  selectedItem: DataList
  onCallBack: (data?: DataList) => void
  item: DataList
}) => {
  const itemSelected = item?.value! === selectedItem?.value!
  return (
    <Pressable
      onPress={() => onCallBack(item!)}
      style={{
        height: 44,
        backgroundColor: itemSelected ? '#EFF5FF' : '#FAF9F6',
        borderWidth: 1,
        borderColor: itemSelected ? '#3479F6' : '#FAF9F6',
        borderRadius: 8,
        justifyContent: 'center',
        marginBottom: 16,
        marginTop: item.value === 6 ? 32 : 0,
        padding: 10,
      }}
    >
      <Text.Body style={{ width: '100%', textAlign: 'center' }}>{item.actionName}</Text.Body>
    </Pressable>
  )
}
