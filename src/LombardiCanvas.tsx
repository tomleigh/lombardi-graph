import React, { useEffect, useRef } from 'react'
import classes from './LombardiCanvas.module.scss'

export const LombardiCanvas = () => {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return

    const context = canvas.getContext('2d')
    if (!context) return

    const resizeCanvas = () => {
      canvas.width = canvas.clientWidth || window.innerWidth
      canvas.height = canvas.clientHeight || window.innerHeight
    }

    const drawCircle = (x: number, y: number) => {
      context.fillStyle = 'lightblue'
      context.beginPath()
      context.arc(x, y, 8, 0, Math.PI * 2)
      context.fill()
    }

    const handleClick = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      const x = event.clientX - rect.left
      const y = event.clientY - rect.top

      drawCircle(x, y)
    }

    resizeCanvas()

    canvas.addEventListener('click', handleClick)
    window.addEventListener('resize', resizeCanvas)

    return () => {
      canvas.removeEventListener('click', handleClick)
      window.removeEventListener('resize', resizeCanvas)
    }
  }, [])

  return (
    <div className={classes.container}>
      <canvas ref={ref} className={classes.canvas} />
      <div className={classes.titleContainer}>
        <h1>Lombardi Canvas</h1>
        <p>Click on the above Canvas to add nodes</p>
      </div>
    </div>
  )
}