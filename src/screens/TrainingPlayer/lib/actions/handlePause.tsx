export const handlePause = (
  playTraining: (isTraining: boolean) => void
): { initiateRest: boolean } => {
  playTraining(false)
  return { initiateRest: false }
}
