import { useState, useEffect, useRef } from 'react'

// Variables de Estado:

// isActive: Indica si el cronómetro está activo.
// isPaused: Indica si el cronómetro está pausado.
// time: Almacena el tiempo transcurrido en segundos.
// Referencia con useRef:

// countRef: Mantiene la referencia al intervalo para poder detenerlo o reanudarlo.
// Funciones de Control:

// handleStart: Inicia el cronómetro.
// handlePause: Pausa el cronómetro.
// handleResume: Reanuda el cronómetro después de estar pausado.
// handleReset: Detiene y reinicia el cronómetro a cero.
// Efecto de Limpieza:

// Función auxiliar para formatear el tiempo en hh:mm:ss o mm:ss
function formatTime(seconds: number) {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const secs = seconds % 60

  const formatted = [
    hours.toString().padStart(2, '0'),
    minutes.toString().padStart(2, '0'),
    secs.toString().padStart(2, '0'),
  ].join(':')

  return hours > 0 ? formatted : formatted.substring(3)
}

type Timeout = NodeJS.Timeout | number

const useTimer = (initialTime = 0) => {
  const [startTime, setStartTime] = useState<number | null>(null)
  const [isActive, setIsActive] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [time, setTime] = useState(initialTime)

  const countRef = useRef<Timeout | null>(null)

  const handleStart = () => {
    if (!isActive) {
      setIsActive(true);
      setIsPaused(false);
      clearInterval(countRef.current as Timeout);
      const start = new Date().getTime();
      setStartTime(start);
      countRef.current = setInterval(() => {
        const now = new Date().getTime();
        setTime(Math.floor((now - start) / 1000));
      }, 1000);
    }
  };

  const handlePause = () => {
    if (countRef.current !== null) {
      clearInterval(countRef.current as Timeout)
    }
    setIsPaused(true)
  }

  const handleResume = () => {
    if (isPaused) {
      setIsPaused(false)
      setStartTime(() => new Date().getTime() - time * 1000)
      countRef.current = setInterval(() => {
        const now = new Date().getTime()
        setTime(Math.floor((now - startTime!) / 1000))
      }, 1000)
    }
  }

  const handleReset = () => {
    if (countRef.current !== null) {
      clearInterval(countRef.current as Timeout)
    }
    setIsActive(false)
    setIsPaused(false)
    setTime(0)
  }

  useEffect(() => {
    return () => {
      if (countRef.current !== null) {
        clearInterval(countRef.current as Timeout)
      }
    }
  }, [])

  const formattedTime = formatTime(time)

  return { formattedTime, isActive, isPaused, handleStart, handlePause, handleResume, handleReset }
}

export default useTimer
