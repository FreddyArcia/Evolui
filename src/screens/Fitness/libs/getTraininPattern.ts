import moment from "moment";

export const getTrainingPattern = (existingDates: string[]): boolean[] => {
    const trainingPattern: boolean[] = [];
  
    if (existingDates.length === 0) {
      return trainingPattern; // Return empty if there are no dates
    }
  
    // Step 1: Find the first and last dates in the existing dates
    const firstDate = moment(existingDates[0]);
    const lastDate = moment(existingDates[existingDates.length - 1]);
  
    // Step 2: Create a set of the existing dates for faster lookup
    const dateSet = new Set(existingDates);
  
    // Step 3: Iterate through all days from the first to the last date
    let currentDate = firstDate.clone();
    while (currentDate.isSameOrBefore(lastDate)) {
      // Check if the current date exists in the set of training dates
      const dateString = currentDate.format('YYYY-MM-DD');
      if (dateSet.has(dateString)) {
        trainingPattern.push(true); // Training exists on this date
      } else {
        trainingPattern.push(false); // No training on this date
      }
  
      // Move to the next day
      currentDate.add(1, 'day');
    }
  
    return trainingPattern;
  };