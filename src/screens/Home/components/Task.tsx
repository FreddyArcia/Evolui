import { Box, Icon, Row, Text } from '@Evolui/design-system'
import { FlashList } from '@shopify/flash-list'
import { styles } from '../styles'
import { useColorScheme } from '@Evolui/contexts'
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
export const Task = () => {
  const { colorScheme } = useColorScheme()
  return (
    <Box p={16} style={[styles(colorScheme).card, { minHeight: 266 }]}>
      <Text.CaptionBold width={'100%'}>Tarefas</Text.CaptionBold>
      <FlashList
        data={DATAFLASHLIST}
        estimatedItemSize={26}
        renderItem={({ item }) => (
          <Row
            alignItems="center"
            style={{ height: 26, gap: 2, opacity: item.state === 'done' ? 0.4 : 1 }}
          >
            {item.state === 'done' ? (
              <Box width={8}>
                <Icon name="check-line" size={9} style={{ marginLeft: -3 }} />
              </Box>
            ) : (
              <Box width={8}>
                <Icon name="checkbox-blank-circle-fill" size={4} />
              </Box>
            )}
            <Text.Caption>{item.taskTitle}</Text.Caption>
          </Row>
        )}
      />
    </Box>
  )
}
