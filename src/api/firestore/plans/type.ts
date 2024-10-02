export interface Training {
    uuid: string
    image: string
    title: string
    weeks: string
    time: number
}

export interface PlanData {
    id?: number
    date?: string
    trainings?: Training[]
    notification?: string
}