export const formaingTrainingXWeeks = (value: string): number => {
  const splitData = value.split(' ')[0]
  switch (splitData) {
    case 'Uma': {
      return 1
    }
    case 'Duas': {
      return 2
    }
    case 'Três': {
      return 3
    }
    case 'Quatro': {
      return 4
    }
    case 'Cinco': {
      return 5
    }
    case 'Seis': {
      return 6
    }
    case 'Sete': {
      return 7
    }
    default:
      return 0
  }
}
