export type TasksState = 'todo' | 'done' | string
export type TasksData = { id: string; taskTitle: string; state: TasksState; fixed: boolean }
