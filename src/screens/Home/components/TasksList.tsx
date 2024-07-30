import { Box, Icon, Row, Text } from '@Evolui/design-system'
import { FlashList } from '@shopify/flash-list'
import { styles } from '../styles'
import { useColorScheme } from '@Evolui/contexts'
import { useCallback } from 'react'
import { router } from 'expo-router'
import { ButtonAtom } from '@Evolui/components/atoms/button'
import { useTasksActions } from '@Evolui/screens/Tasks/hooks/useTasksActions'
const DATAFLASHLIST = [
  {
    taskTitle: 'Título da tarefa',
    state: 'todo',
  },
  {
    taskTitle: 'Título da tarefa ',
    state: 'done',
  },
  {
    taskTitle: 'Título da tarefa',
    state: 'todo',
  },
  {
    taskTitle: 'Título da tarefa',
    state: 'todo',
  },
  {
    taskTitle: 'Título da tarefa ',
    state: 'done',
  },
  {
    taskTitle: 'Título da tarefa',
    state: 'todo',
  },
  {
    taskTitle: 'Título da tarefa ',
    state: 'done',
  },
  {
    taskTitle: 'Título da tarefa',
    state: 'todo',
  },
]
export const TasksList = () => {
  const { colorScheme } = useColorScheme()
  const navigateToTasks = useCallback(() => {
    router.navigate({
      pathname: 'home/tasks',
    })
  }, [])
  const { tasksData } = useTasksActions()
  return (
    <Box p={16} style={[styles(colorScheme).card, { height: 266 }]}>
      <Text.CaptionBold width={'100%'}>Tarefas</Text.CaptionBold>
      <Box style={{ height: 225 }}>
        <FlashList
          data={tasksData}
          estimatedItemSize={225}
          renderItem={(data) => {
            const { item } = data
            return (
              <ButtonAtom variant="link" onPress={navigateToTasks}>
                <Row
                  style={{
                    alignItems: 'flex-start',
                    width: '100%',
                    minHeight: 26,
                    gap: 2,
                    opacity: item.state === 'done' ? 0.4 : 1,
                    paddingBottom: 4
                  }}
                >
                  {item.state === 'done' ? (
                    <Box maxWidth={8} flex={1}>
                      <Icon name="check-line" size={9} style={{marginTop: 8, marginLeft: -3 }} />
                    </Box>
                  ) : (
                    <Box maxWidth={8} flex={1}>
                      <Icon name="checkbox-blank-circle-fill" size={4} style={{marginTop: 8}} />
                    </Box>
                  )}
                  <Box flex={1}>
                    <Text.Caption>{item.taskTitle}</Text.Caption>
                  </Box>
                </Row>
              </ButtonAtom>
            )
          }}
        />
      </Box>
    </Box>
  )
}
