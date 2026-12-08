import { useEffect, useRef } from 'react'
import { RoadField, drawStatic } from './road/RoadField'
import type { Cue, End, FormName } from './road/forms'

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * The glyph coast road behind the stage; `dusk` goes from sunset (0) to night (1). `still` renders one
 * static frame (print, previews). On a scene it plays the scene's script and freezes at its `end`;
 * on a slide (`hold`) it stays still, and the stylesheet blurs and darkens it under the text.
 */
export function Field({ form, dusk, still = false, sheet, traffic, end, hold = false }: { form: FormName; dusk: number; still?: boolean; sheet?: string; traffic?: Cue[]; end?: End; hold?: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const field = useRef<RoadField | null>(null)

  useEffect(() => {
    if (still || !canvas.current) return
    const instance = new RoadField(canvas.current, reducedMotion(), form, dusk)
    field.current = instance
    const resize = new ResizeObserver(() => instance.resize())
    resize.observe(canvas.current)
    return () => { resize.disconnect(); instance.dispose(); field.current = null }
    // The field is created once; later forms arrive through setForm.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [still])

  useEffect(() => {
    if (!still) { field.current?.setForm(form, dusk); return }
    if (canvas.current) drawStatic(canvas.current, form, dusk)
  }, [form, dusk, still])

  // M (in either window) freezes the drive and starts it again.
  useEffect(() => {
    const toggle = () => field.current?.togglePause()
    addEventListener('road:pause', toggle)
    return () => removeEventListener('road:pause', toggle)
  }, [])

  // A new sheet: a scene starts its own script of lorries, a slide holds the road still.
  useEffect(() => { field.current?.setScene(traffic, end, hold) }, [sheet]) // eslint-disable-line react-hooks/exhaustive-deps

  return <canvas ref={canvas} className="field" aria-hidden="true" />
}
