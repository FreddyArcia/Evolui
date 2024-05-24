export default function decodeTime(timeStr: string) {
    let parts = timeStr.split(':').map(Number);
    let seconds = 0;
    if (parts.length === 3) { // Formato hh:mm:ss
      seconds = parts[0] * 3600 + parts[1] * 60 + parts[2];
    } else if (parts.length === 2) { // Formato mm:ss
      seconds = parts[0] * 60 + parts[1];
    }
    return seconds;
  }
  