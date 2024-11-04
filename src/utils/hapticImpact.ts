import { impactAsync, ImpactFeedbackStyle } from 'expo-haptics'
import { logErrorToFirestore } from './logError'
import { isWeb } from '@Evolui/design-system/utils/PlatformUtil'

export const hapticImpact = async (hapticStyle?: ImpactFeedbackStyle): Promise<void> => {
  try {
    if (isWeb) return

    await impactAsync(hapticStyle ?? ImpactFeedbackStyle.Medium)
  } catch {
    logErrorToFirestore('[hapticImpact]', '')
    // TODO: Handle error somehow
  }
}
