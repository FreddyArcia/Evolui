import { Pressable } from 'react-native'
import { DataList } from '..'
import { Text, switchColor, themeColors } from '@Evolui/design-system'
import { useColorScheme } from '@Evolui/contexts'
export const RenderItem = ({
  item,
  selectedItem,
  onCallBack,
}: {
  selectedItem: DataList
  onCallBack: (data?: DataList) => void
  item: DataList
}) => {
  const { colorScheme } = useColorScheme()

  const itemSelected = item?.value! === selectedItem?.value!
  return (
    <Pressable
      onPress={() => onCallBack(item!)}
      style={{
        height: 44,
        backgroundColor: itemSelected ? themeColors.gray[700] : themeColors.gray[910],
        borderWidth: 1,
        borderColor: itemSelected ? switchColor(colorScheme, 'brand_primary_color') : themeColors.gray[910],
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
