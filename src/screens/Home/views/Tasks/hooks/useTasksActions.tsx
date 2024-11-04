import { createTask, deleteTask, getTasks, updateTask } from '@Evolui/api/firestore/tasks'
import { TasksData } from '@Evolui/api/firestore/tasks/type'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { useAtom } from 'jotai'
import { useState } from 'react'
import { appTasksAtom } from '@Evolui/store/Tasks'

export const useTasksActions = () => {
  const [tasksStore, setTasksStore] = useAtom<TasksData[]>(appTasksAtom)

  const [appStore] = useAtom<AppStore | null>(appStoreAtom)

  const handleGetTasks = async () => {
    await getTasks(appStore?.user?.user_uuid!).then((response: TasksData[] | null) => {
      setTasksStore(response ?? [])
    })
  }

  const [newTasksData, setNewTasksData] = useState<string | null>(null)

  const handleCreateTasks = async () => {
    if (newTasksData) {
      const newTask = {
        taskTitle: newTasksData,
        state: 'todo',
        fixed: false,
      };

      const tempData = {...newTask, id: 'temp-id-' + new Date().getTime()}
  
      // Optimista
      setTasksStore((prevTasks) => [...prevTasks, tempData]);
  
      // Firebase
      await createTask(newTask, appStore?.user?.user_uuid!).then((response: boolean) => {
        if (!response) {
          // Error, delete task of atom
          setTasksStore((prevTasks) => prevTasks.filter(task => task.id !== tempData.id));
        } else {
          handleGetTasks(); // Vuelve a sincronizar el estado con Firebase
        }
      });
    }
  }

  const handleUpdateTasks = async ({ id, taskTitle, state, fixed }: TasksData) => {
    const updatedTask = {
      id,
      taskTitle,
      state,
      fixed,
    };
  
    // Optimista
    setTasksStore((prevTasks) =>
      prevTasks.map((task) => (task.id === id ? updatedTask : task))
    );
  
    // Firebase
    await updateTask(updatedTask, appStore?.user?.user_uuid!, id).then((response: boolean) => {
      if (!response) {
        // Error, reload
        handleGetTasks();
      }
    });
  }

  const handleDeleteTasks = async ({ id }: TasksData) => {
    // Optimista
    const previousTasks = tasksStore; // Guardar el estado anterior por si hay un error
    setTasksStore((prevTasks) => prevTasks.filter((task) => task.id !== id));
  
    // Firebase
    await deleteTask(appStore?.user?.user_uuid!, id).then((response: boolean) => {
      if (!response) {
        // Error, restaura las tareas anteriores
        setTasksStore(previousTasks);
      }
    });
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
