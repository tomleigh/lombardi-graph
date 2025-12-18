import React, { useEffect, useRef } from 'react'
import classes from './LombardiCanvas.module.scss'

export const LombardiCanvas = () => {

  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return

    const context = canvas.getContext('2d')
    if (!context) return

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = ref.current?.clientWidth || window.innerWidth
      canvas.height = ref.current?.clientHeight || window.innerHeight
    }

    // Draw a circle in the center
    const drawCircle = () => {
      if (!context) return
      context.clearRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = 'lightblue'
      context.beginPath()
      context.arc(canvas.width / 2, canvas.height / 2, 8, 0, Math.PI * 2)
      context.fill()
    }

    // Initial draw
    resizeCanvas()
    drawCircle()

    // Redraw on window resize
    const redraw = () => {
      resizeCanvas()
      drawCircle()
    }
    window.addEventListener('resize', redraw)

    // Cleanup on unmount
    return () => {
      window.removeEventListener('resize', redraw)
    }
  }, [])

  return (
    <div className={classes.container}>
      <canvas ref={ref} className={classes.canvas}>Lombardi Canvas</canvas>
      <div className={classes.titleContainer}>
        <h1>Lombardi Canvas</h1>
        <p>Click on the above Canvas to add nodes</p>
      </div>
    </div>
  )
}

