export interface Training {
    uuid: string
    image: string
    title: string
    weeks: string
    time: number
    is_done: boolean
}

export interface PlanData {
    id?: number
    date?: string
    trainings?: Training[]
    notification?: string
}