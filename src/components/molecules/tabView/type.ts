export type TabViewData = {
  title: string
  content: React.ReactNode
}

export interface TabViewMoleculeProps {
  step: number
  data: Array<TabViewData>
  setStep: React.Dispatch<React.SetStateAction<number>>
}
