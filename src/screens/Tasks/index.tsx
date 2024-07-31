import { TabViewMolecule } from '@Evolui/components/molecules/tabView'
import { useColorScheme } from '@Evolui/contexts'
import { Box, Icon, Input, Spacer, Text, switchColor, useBottomSheet } from '@Evolui/design-system'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import { useCallback, useState } from 'react'
import { LandingHeader } from '@Evolui/components'
import { ButtonAtom } from '@Evolui/components/atoms/button'
import { useTasksActions } from './hooks/useTasksActions'
import { TasksList } from './components'
import { useAtom } from 'jotai'
import { TasksData } from '@Evolui/api/firestore/tasks/type'
import { appTasksAtom } from '@Evolui/store/Tasks'

export const TasksScreen = () => {
  const [step, setStep] = useState(0)
  const { colorScheme } = useColorScheme()
  const [tasksStore] = useAtom<TasksData[] | null>(appTasksAtom)
  const [loading, setLoading] = useState(false)

  const { handleCreateTasks, newTasksData, setNewTasksData } = useTasksActions()

  const tabViewData = [
    { title: 'Todas', content: <TasksList /> },
    {
      title: 'Fixas',
      content: <TasksList fixed />,
    },
  ]

  const {
    bottomSheetComponentRenderFunction,
    presentBottomSheet,
    height,
    keyboardVisible,
    bottomSheetRef,
  } = useBottomSheet({
    title: 'Adicionar tarefa',
  })
  const handleClose = useCallback(() => {
    bottomSheetRef?.current?.snapToPosition(-1)
  }, [bottomSheetRef])

  const bottomSheet = bottomSheetComponentRenderFunction(
    <Box height={keyboardVisible ? height : 'auto'} p={20} style={{ gap: 24 }}>
      <Input
        placeholder="Descreve a nova tarefa"
        onChange={(event) => {
          const value = event.nativeEvent.text
          setNewTasksData(value)
        }}
      />
      <ButtonAtom
        style={[loading && { pointerEvents: 'none' }, { opacity: !loading ? 1 : 0.7 }]}
        onPress={() => {
          setLoading(true)

          if (newTasksData?.length! > 0) {
            handleCreateTasks().finally(() => {
              setLoading(false)
            })
          }

          if (bottomSheetRef) {
            handleClose()
          }
        }}
      >
        {!loading ? 'Guardar' : 'loading...'}
      </ButtonAtom>
      <Spacer y={8} />
    </Box>
  )

  return (
    <StandardView
      topColor="body_secondary_bg"
      style={{ backgroundColor: switchColor(colorScheme, 'body_secondary_bg') }}
    >
      <Box style={{ gap: 36 }}>
        <LandingHeader
          title={<Text.H1Bold textAlign="center">Tarefas do dia</Text.H1Bold>}
          tools={
            <ButtonAtom variant="link" onPress={presentBottomSheet} style={{ padding: 8 }}>
              <Icon name="add-fill" size={24} />
            </ButtonAtom>
          }
        />
        {tabViewData && <TabViewMolecule step={step} setStep={setStep} data={tabViewData} />}
      </Box>
      {bottomSheet}
    </StandardView>
  )
}
