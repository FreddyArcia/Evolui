import { TasksData } from '@Evolui/api/firestore/tasks/type'
import { Radio } from '@Evolui/components/molecules/Field/Radio'
import { ColorSchemeName, useColorScheme } from '@Evolui/contexts'
import { Box, Column, Icon, Row, Text, switchColor } from '@Evolui/design-system'
import { ListRenderItemInfo } from '@shopify/flash-list'
import { StyleSheet } from 'react-native'

export const ItemTask = ({ data }: { data: ListRenderItemInfo<TasksData> }) => {
  const { colorScheme } = useColorScheme()
  const { item } = data

  return (
    <Row style={stiles(colorScheme).ItemTaskRow}>
      <Column flex={1} style={{ overflow: 'hidden', opacity: item.state === 'done' ? 0.3 : 1 }}>
        <Box style={{ width: '100%' }} flexDirection="row">
            <Radio
              value={item.state === 'done' ? item.taskTitle : undefined}
              onChange={(value) => {
                console.info('ItemTask radio value: ', value)
              }}
              name="age"
              radioOptions={[item.taskTitle]}
              label={item.taskTitle}
              labelStyle={stiles(colorScheme).RadioLabelStyle}
            />
          </Box>
      </Column>
      <Column p={8} flex={1} maxWidth={40}>
        {item.fixed ? (
          <Icon name="pushpin-fill" size={24} />
        ) : (
          <Icon name="pushpin-line" size={24} />
        )}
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
