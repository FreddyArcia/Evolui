import { MarkedDates } from '@Evolui/components/atoms/calendar/type'

export const handleGetSubtitle = (entries: MarkedDates | undefined): string | undefined => {
    if(!entries){
        console.log('no entries')
        return
    }

    const entryDates = Object.keys(entries);
 
    // Get the first and last dates
    const firstDate = new Date(entryDates[0]);
    const lastDate = new Date(entryDates[entryDates.length - 1]);
  
    // Function to format day of the week and day/month
    const formatDate = (date: Date) => {
      const daysOfWeek = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
      const dayOfWeek = daysOfWeek[date.getDay()];
      const day = date.getDate().toString().padStart(2, '0'); 
      const month = (date.getMonth() + 1).toString().padStart(2, '0');
      return `${dayOfWeek}, ${day}/${month}`;
    };
  
    // Get formatted first and last entry
    const firstEntryFormatted = formatDate(firstDate);
    const lastEntryFormatted = formatDate(lastDate);
  
    return `${firstEntryFormatted} a ${lastEntryFormatted}`;
  };
