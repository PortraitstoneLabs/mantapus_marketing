import { Canvas } from '@react-three/fiber'
import { Bounds, Center, Text3D } from '@react-three/drei'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import font from 'three/examples/fonts/helvetiker_bold.typeface.json'

const useEdits = create(persist(
  (set) => ({
    edits: {},
    change: (id, patch) => set((s) => ({ edits: { ...s.edits, [id]: { ...s.edits[id], ...patch } } })),
    reset: (id) => set((s) => ({ edits: { ...s.edits, [id]: undefined } })),
  }),
  { name: 'mantapus-3d-text' },
))
const editing = new URLSearchParams(location.search).has('edit')

export default function Heading3D({ id, text, as: Tag = 'h2' }) {
  const saved = useEdits((s) => s.edits[id])
  const { change, reset } = useEdits()
  const v = { text, color: '#1d3b8b', side: '#b92d39', depth: 0.35, bevel: 0.03, angle: -15, ...saved }
  const lines = v.text.split('\n')
  const set = (key, value) => change(id, { [key]: value })

  return (
    <div className="mb-6">
      <Tag className="sr-only">{v.text}</Tag>
      <div aria-hidden="true" style={{ height: `${lines.length * (Tag === 'h1' ? 5 : 3.5)}rem` }}>
        <Canvas orthographic camera={{ position: [0, 0, 100] }} frameloop="demand">
          <ambientLight intensity={1.2} />
          <directionalLight position={[3, 5, 8]} intensity={2} />
          <Bounds key={JSON.stringify(v)} fit clip observe margin={1.1}>
            <group rotation={[0.15, (v.angle * Math.PI) / 180, 0]}>
              <Center>
                {lines.map((line, i) => (
                  <Text3D key={i} font={font} size={1} height={v.depth} position={[0, -i * 1.4, 0]}
                    bevelEnabled bevelSize={v.bevel} bevelThickness={v.bevel} curveSegments={8}>
                    {line || ' '}
                    <meshStandardMaterial attach="material-0" color={v.color} />
                    <meshStandardMaterial attach="material-1" color={v.side} />
                  </Text3D>
                ))}
              </Center>
            </group>
          </Bounds>
        </Canvas>
      </div>
      {editing && (
        <fieldset className="border-2 border-ink rounded-md p-3 text-base space-y-2">
          <legend>Edit 3D heading</legend>
          <textarea aria-label="Heading text" rows={lines.length} value={v.text}
            onChange={(e) => set('text', e.target.value)} className="field" />
          <div className="flex flex-wrap gap-4 items-center">
            <label>Front <input type="color" value={v.color} onChange={(e) => set('color', e.target.value)} /></label>
            <label>Sides <input type="color" value={v.side} onChange={(e) => set('side', e.target.value)} /></label>
            {[['depth', 0.05, 1, 0.05], ['bevel', 0, 0.08, 0.01], ['angle', -35, 35, 1]].map(([k, min, max, step]) => (
              <label key={k} className="capitalize">{k} <input type="range" min={min} max={max} step={step}
                value={v[k]} onChange={(e) => set(k, +e.target.value)} /></label>
            ))}
            <button type="button" onClick={() => reset(id)} className="underline cursor-pointer">Reset</button>
          </div>
        </fieldset>
      )}
    </div>
  )
}
