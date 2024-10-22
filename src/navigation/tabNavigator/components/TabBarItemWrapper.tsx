import { Pressable } from '@bacons/react-views'
import { PressableStateCallbackType, ViewStyle } from 'react-native'

import { useIsTabSelected } from '../hooks'
import { TabbedNavigator } from '../tab-slot'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'

export function TabBarItemWrapper({
  children,
  id,
  name,
  onPress,
  params,
  style,
}: {
  children?: (
    props: PressableStateCallbackType & { hovered: boolean; focused: boolean }
  ) => JSX.Element
  id: string
  name: string
  onPress?: () => void
  params?: Record<string, string>
  style?: ViewStyle
}) {
  const focused = useIsTabSelected(id)
  const { goToHomeViews, goToFitnessViews, goToNutritionViews, goToProgressViews } = useNavigateTo() // Desestructura las funciones de navegación

  const handleNavigation = () => {
    // Lógica para determinar qué vista navegar
    if (name === 'home') {
      goToHomeViews({ subView: 'home', params })
    } else if (name === 'fitness') {
      goToFitnessViews({ subView: 'fitness', params })
    } else if (name === 'nutrition') {
      goToNutritionViews({ subView: 'nutrition', params })
    } else if (name === 'progress') {
      goToProgressViews({ subView: 'progress', params })
    } else {
      // Si el nombre no coincide con los principales, puedes agregar más casos o una navegación genérica
      console.warn(`Navigation for ${name} is not implemented`)
    }
  }

  if (onPress) {
    return <Pressable onPress={onPress}>{(props) => children?.({ ...props, focused })}</Pressable>
  }

  return (
    <Pressable onPress={handleNavigation} style={[{ padding: 14 }]}>
      {(props) => children?.({ ...props, focused })}
    </Pressable>
  )
}
