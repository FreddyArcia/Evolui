import { ResponseHandlePlayer } from '../handlePlayer'

export const handlePause = (playTraining: (isTraining: boolean) => void): ResponseHandlePlayer => {
  playTraining(false)
  return { initiateRest: false, type: 'short' }
}
