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

export interface DateInfo {
    day: string;
    month: string;
    year: number;
}

export interface DayData {
    filteredData: PlanData | undefined;
    weekDay: string;
    dateInfo: DateInfo;
}