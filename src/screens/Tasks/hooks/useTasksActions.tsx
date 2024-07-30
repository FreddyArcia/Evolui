import { createTask, getTasks } from '@Evolui/api/firestore/tasks'
import { TasksData } from '@Evolui/api/firestore/tasks/type'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { useAtom } from 'jotai'
import { useEffect, useState } from 'react'
import { TasksList } from '../components'

export const useTasksActions = () => {
  const [tasksData, setTasksData] = useState<TasksData[] | null>(null)

  const [appStore] = useAtom<AppStore | null>(appStoreAtom)

  const handleGetTasks = async () => {
    await getTasks(appStore?.user?.user_uuid!).then((response: TasksData[] | null) => {
      if (!response) {
        return null
      } else {
        setTasksData(response)
        return response
      }
    })
  }

  const [newTasksData, setNewTasksData] = useState<string | null>(null)

  const handleCreateTasks = async () => {
    if (newTasksData) {
      const prevData = {
        taskTitle: newTasksData,
        state: 'todo',
        fixed: false,
      }
      await createTask(prevData, appStore?.user?.user_uuid!).then((response: boolean) => {
        if (!response) {
          return null
        } else {
          handleGetTasks()
        }
      })
    }
  }
  const tabViewData = tasksData
    ? [
        { title: 'Todas', content: <TasksList data={tasksData!} /> },
        { title: 'Fixas', content: <TasksList fixed data={tasksData!} /> },
      ]
    : null

  useEffect(() => {
    if (!tasksData) {
      handleGetTasks()
    }
  }, [tasksData])

  return { tasksData, handleGetTasks, tabViewData, handleCreateTasks, newTasksData, setNewTasksData }
}
