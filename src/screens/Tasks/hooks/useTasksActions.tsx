import { createTask, deleteTask, getTasks, updateTask } from '@Evolui/api/firestore/tasks'
import { TasksData } from '@Evolui/api/firestore/tasks/type'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { useAtom } from 'jotai'
import { useEffect, useState } from 'react'
import { TasksList } from '../components'
import { appTasksAtom } from '@Evolui/store/Tasks'

export const useTasksActions = () => {
  const [tasksStore, setTasksStore] = useAtom<TasksData[] | null>(appTasksAtom)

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

  const handleUpdateTasks = async ({
    id,
    taskTitle,
    state,
    fixed,
  }: TasksData) => {
    const prevData = {
      taskTitle,
      state,
      fixed,
    }
    await updateTask(prevData, appStore?.user?.user_uuid!, id).then((response: boolean) => {
      if (!response) {
        return null
      } else {
        handleGetTasks()
      }
    })
  }

  const handleDeleteTasks = async ({
    id
  }: TasksData) => {
    await deleteTask(appStore?.user?.user_uuid!, id).then((response: boolean) => {
      if (!response) {
        return null
      } else {
        handleGetTasks()
      }
    })
  }

  

  return {
    tasksStore,
    handleGetTasks,
    handleCreateTasks,
    newTasksData,
    setNewTasksData,
    handleUpdateTasks,
    handleDeleteTasks,
  }
}
