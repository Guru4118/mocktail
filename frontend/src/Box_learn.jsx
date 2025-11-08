import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

function Box_learn() {
  const tl = useRef() // timeline reference

  useGSAP(() => {
    tl.current = gsap.timeline({
      repeat: -1,
      yoyo: true,
      defaults: { duration: 1, ease: 'power1.inOut' }
    })

    tl.current
      .to('#red-box', {
        x: 200,
        y: 100,
        rotation: 180,
        backgroundColor: '#0000ff',
        borderRadius: '50%'
      })
      .to('#red-box', {
        scale: 1.5,
        backgroundColor: '#00ff00'
      })
      .to('#red-box', {
        x: 0,
        y: 0,
        rotation: 360,
        backgroundColor: '#ff0000',
        scale: 1
      })
  }, [])

  // Toggle play/pause
  const togglePlay = () => {
    if (!tl.current) return
    if (tl.current.paused()) {
      tl.current.play()
    } else {
      tl.current.pause()
    }
  }

  return (
    <div className='flex flex-col items-center justify-center h-screen gap-4'>
      <button
        onClick={togglePlay}
        className='px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition'
      >
        Play / Pause
      </button>

      <div
        id='red-box'
        className='bg-red-500 w-[100px] h-[100px]'
      ></div>
    </div>
  )
}

export default Box_learn
