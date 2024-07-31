import { FlashList } from '@shopify/flash-list'
import { ItemTask } from './ItemTask'
import { TasksData } from '@Evolui/api/firestore/tasks/type'
import { View } from 'moti'
import { Alert, Dimensions, StyleSheet } from 'react-native'
import { ColorSchemeName, useColorScheme } from '@Evolui/contexts'
import { Box, switchColor } from '@Evolui/design-system'
import { RenderRightActions } from '@Evolui/components/atoms/swipeableCard/components/renderRightActions'
import { useDerivedValue, useSharedValue } from 'react-native-reanimated'
import { Swipeable } from 'react-native-gesture-handler'
import { useAtom } from 'jotai'
import { appTasksAtom } from '@Evolui/store/Tasks'
import { useTasksActions } from '../hooks/useTasksActions'

export const TasksList = ({ fixed }: { fixed?: boolean }) => {
  const { colorScheme } = useColorScheme()
  const [tasksStore] = useAtom<TasksData[]>(appTasksAtom)
  const { handleDeleteTasks } = useTasksActions()
  const SIZE = 80
  const offset = useSharedValue<number>(0)
  const actionWidth = useDerivedValue(() => SIZE, [offset])

  const fixedData = tasksStore?.filter((i) => i.fixed) ?? []

  const handleAlertDelete = (item: TasksData) => {
    Alert.alert(
      'Delete this item?',
      'Are you sure you want to delete this task?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => handleDeleteTasks(item) },
      ],
      { cancelable: true }
    )
  }

  return (
    <View style={[styles(colorScheme).TasksListView]}>
      <Box
        style={[
          styles(colorScheme).TasksListBox,
          { height: Dimensions.get('window').height / 1.48 },
        ]}
      >
        <FlashList
          data={fixed ? fixedData : tasksStore}
          estimatedItemSize={Dimensions.get('window').height / 1.7}
          keyExtractor={(item) => item.id!}
          renderItem={(itemData) => (
            <Swipeable
              renderRightActions={() => (
                <RenderRightActions
                  actionWidth={actionWidth}
                  onRightAction={() => handleAlertDelete(itemData.item)}
                />
              )}
            >
              <ItemTask fixed={fixed ?? false} data={itemData} />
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
