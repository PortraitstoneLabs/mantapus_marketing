import { useEffect, useRef, useState } from 'react'

export default function Puzzle() {
  const canvas = useRef(null)
  const [status, setStatus] = useState('Loading the puzzle…')

  useEffect(() => {
    let game, gone = false
    const fail = () => !gone && setStatus('The puzzle could not be loaded.')
    const script = document.createElement('script')
    script.src = '/unity/Build/unity.loader.js'
    script.onerror = fail
    script.onload = async () => {
      if (gone) return
      try {
        game = await window.createUnityInstance(canvas.current, {
          dataUrl: '/unity/Build/unity.data',
          frameworkUrl: '/unity/Build/unity.framework.js',
          codeUrl: '/unity/Build/unity.wasm',
        })
        if (gone) game.Quit()
        else setStatus('')
      } catch {
        fail()
      }
    }
    document.body.appendChild(script)
    return () => {
      gone = true
      script.remove()
      game?.Quit()
    }
  }, [])

  return (
    <section className="py-12 text-center">
      <h1>Return to now</h1>
      <p role="status">{status}</p>
      <canvas ref={canvas} id="unity-canvas" tabIndex={0} className="mx-auto w-full max-w-md aspect-[2/3]" />
    </section>
  )
}
