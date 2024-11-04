import { Box, Icon, Row, Text } from '@Evolui/design-system'
import { FlashList } from '@shopify/flash-list'
import { styles } from '../styles'
import { useColorScheme } from '@Evolui/contexts'
import { useEffect } from 'react'
import { TasksData } from '@Evolui/api/firestore/tasks/type'
import { getTasks } from '@Evolui/api/firestore/tasks'
import { useAtom } from 'jotai'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { appTasksAtom } from '@Evolui/store/Tasks'
import { Pressable } from 'react-native'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'

export const TasksList = () => {
  const { colorScheme } = useColorScheme()
  const [tasksStore, setTasksStore] = useAtom<TasksData[]>(appTasksAtom)
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)

  const handleGetTasks = async () => {
    await getTasks(appStore?.user?.user_uuid!).then((response: TasksData[] | null) => {
      if (!response) {
        return null
      } else {
        setTasksStore(response)
        return response
      }
    })
  }

  const { goToHomeViews } = useNavigateTo()

  useEffect(() => {
    if (!tasksStore) {
      handleGetTasks()
    }
  }, [tasksStore])

  return (
    <Pressable onPress={()=>goToHomeViews({subView:'tasks'})}>
      <Box p={16} style={[styles(colorScheme).card, { height: 266 }]}>
        <Text.CaptionBold width={'100%'}>Tarefas</Text.CaptionBold>
        <Box style={{ height: 225 }}>
          <FlashList
            data={tasksStore}
            estimatedItemSize={225}
            renderItem={(data) => {
              const { item } = data
              return (
                <Row
                  style={{
                    alignItems: 'flex-start',
                    width: '100%',
                    minHeight: 26,
                    gap: 2,
                    opacity: item.state === 'done' ? 0.4 : 1,
                    paddingBottom: 4,
                  }}
                >
                  {item.state === 'done' ? (
                    <Box maxWidth={8} flex={1}>
                      <Icon name="check-line" size={9} style={{ marginTop: 6, marginLeft: -3 }} />
                    </Box>
                  ) : (
                    <Box maxWidth={8} flex={1}>
                      <Icon name="checkbox-blank-circle-fill" size={4} style={{ marginTop: 8 }} />
                    </Box>
                  )}
                  <Box flex={1}>
                    <Text.Caption numberOfLines={1} style={{ flexWrap: 'nowrap' }}>
                      {item.taskTitle}
                    </Text.Caption>
                  </Box>
                </Row>
              )
            }}
          />
        </Box>
      </Box>
    </Pressable>
  )
}
