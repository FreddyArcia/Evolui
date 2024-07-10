export const handlePlay = (
  playTraining: (isTraining: boolean) => void
): { initiateRest: boolean } => {
  playTraining(true)
  return { initiateRest: false }
}
