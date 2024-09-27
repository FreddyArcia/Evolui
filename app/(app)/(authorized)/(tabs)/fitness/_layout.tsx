import { TrainingProvider } from '@Evolui/contexts/TrainingContextProps';
import { useScreenOptions } from '@Evolui/hooks';
import { Stack } from 'expo-router'

export const unstable_settings = {
  initialRouteName: 'Training',
}

export default function DynamicLayout() {
  useScreenOptions({
    headerShown: false,
  })
  return (
    <TrainingProvider>
      <Stack />
    </TrainingProvider>
  );
}
