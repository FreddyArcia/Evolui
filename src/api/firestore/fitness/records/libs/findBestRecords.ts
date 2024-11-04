import { HistoriesSets } from '../type'

export function findBestRecords(sets: Array<HistoriesSets>): Array<Partial<HistoriesSets>> {
  const sortedSets = sets.sort((a, b) => {
    if (a.hits === b.hits) {
      return b.weight - a.weight
    }
    return b.hits - a.hits
  })

  const bestRecords: Array<Partial<HistoriesSets>> = []
  const uniqueHits = new Set()

  for (const set of sortedSets) {
    if (!uniqueHits.has(set.hits)) {
      bestRecords.push(set)
      uniqueHits.add(set.hits)
    }

    //INFO: This limits to 24 records per exercise.
    if (bestRecords.length >= 24) break
  }

  return bestRecords
}
