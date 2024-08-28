import { ResponseHandlePlayer } from "../useHandlePlayer"

export const handlePlay = (playTraining: (isTraining: boolean) => void): ResponseHandlePlayer => {
  playTraining(true)
  return { initiateRest: false, type: 'short' }
}
