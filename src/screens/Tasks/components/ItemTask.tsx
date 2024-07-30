import { TasksData } from '@Evolui/api/firestore/tasks/type'
import { Radio } from '@Evolui/components/molecules/Field/Radio'
import { ColorSchemeName, useColorScheme } from '@Evolui/contexts'
import { Box, Column, Icon, Row, Text, switchColor } from '@Evolui/design-system'
import { ListRenderItemInfo } from '@shopify/flash-list'
import { StyleSheet } from 'react-native'
import { useTasksActions } from '../hooks/useTasksActions'
import { ButtonAtom } from '@Evolui/components/atoms/button'

export const ItemTask = ({ data, fixed }: { data: ListRenderItemInfo<TasksData>, fixed: boolean }) => {
  const { colorScheme } = useColorScheme()
  const { handleUpdateTasks } = useTasksActions()
  const { item } = data

  return (
    <Row style={stiles(colorScheme).ItemTaskRow}>
      <Column flex={1} style={{ overflow: 'hidden', opacity: item.state === 'done' ? 0.3 : 1 }}>
        <Box style={{ width: '100%' }} flexDirection="row">
          <Radio
            value={item.state === 'done' ? item.taskTitle : undefined}
            onChange={() => {
              const preData = {
                ...item,
                task_id: item.id,
                state: item.state === 'done' ? 'todo' : 'done',
              }
              console.log('[preData] handleUpdateasks: ', preData)
              handleUpdateTasks(preData)
            }}
            name="age"
            radioOptions={[item.taskTitle]}
            label={item.taskTitle}
            labelStyle={stiles(colorScheme).RadioLabelStyle}
          />
        </Box>
      </Column>
      <Column p={8} flex={1} maxWidth={40}>
        <ButtonAtom
          variant='link'
          onPress={() => {
            const preData = {
              ...item,
              task_id: item.id,
              fixed: !item.fixed,
            }
            console.log('[preData] handleUpdateasks: ', preData)
            handleUpdateTasks(preData)
          }}
        >
          {item.fixed ? (
            <Icon name="pushpin-fill" size={24} />
          ) : (
            <Icon name="pushpin-line" size={24} />
          )}
        </ButtonAtom>
      </Column>
    </Row>
  )
}

const stiles = (colorScheme: ColorSchemeName) =>
  StyleSheet.create({
    ItemTaskRow: {
      gap: 3,
      minHeight: 56,
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingLeft: 16,
      paddingRight: 10,
      paddingVertical: 6,
      backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
    },
    RadioLabelStyle: { display: 'none' },
  })
