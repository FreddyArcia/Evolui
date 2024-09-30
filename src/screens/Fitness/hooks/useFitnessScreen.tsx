import { Challenges, Programs } from "@Evolui/screens/Home/components"
import { useState } from "react"

export const useFitnessScreen = () => {
    const [step, setStep] = useState(0)
    const tabViewData = [
        {
          title: 'Programas',
          content: <Programs />,
        },
        {
          title: 'Desafios',
          content: <Challenges />,
        },
      ]
    return {step, setStep, tabViewData}
}