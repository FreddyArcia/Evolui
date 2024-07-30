import { FlashList } from '@shopify/flash-list'
import { ItemTask } from './ItemTask'
import { TasksData } from '@Evolui/api/firestore/tasks/type'
import { View } from 'moti'
import { Dimensions, StyleSheet } from 'react-native'
import { ColorSchemeName, useColorScheme } from '@Evolui/contexts'
import { Box, switchColor } from '@Evolui/design-system'
import { RenderRightActions } from '@Evolui/components/atoms/swipeableCard/components/renderRightActions'
import { useDerivedValue, useSharedValue } from 'react-native-reanimated'
import { Swipeable } from 'react-native-gesture-handler'
import { useMemo } from 'react'

export const TasksList = ({ data, fixed }: { data: TasksData[]; fixed?: boolean }) => {
  const { colorScheme } = useColorScheme()
  const SIZE = 80
  const offset = useSharedValue<number>(0)
  const actionWidth = useDerivedValue(() => SIZE, [offset])

  return (
    <View style={[styles(colorScheme).TasksListView]}>
      <Box style={[styles(colorScheme).TasksListBox, { height: Dimensions.get('window').height / 1.7}]}>
        <FlashList
          data={fixed ? data.filter((i) => i.fixed) : data}
          estimatedItemSize={Dimensions.get('window').height / 1.7}
          keyExtractor={(item) => item.id!}
          renderItem={(item) => (
            <Swipeable
              renderRightActions={() => (
                <RenderRightActions
                  actionWidth={actionWidth}
                  onRightAction={() => console.info('[TasksList] [FlashList] Item onCallBack')}
                />
              )}
            >
              <ItemTask data={item} />
            </Swipeable>
          )}
        />
      </Box>
    </View>
  )
}

const styles = (colorScheme: ColorSchemeName) =>
  StyleSheet.create({
    TasksListView: {
      paddingHorizontal: 20,
    },
    TasksListBox: {
      paddingVertical: 8,
      backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
      borderRadius: 12,
    },
  })
