import { useRef, useEffect, useState, useMemo } from 'react'
import HomeScreen from './HomeScreen'
import { savePainting } from './storage'
import { useLang } from './LangContext'
import LangPicker from './LangPicker'
import './App.css'

const SPEEDS = { slow: 1200, normal: 700, fast: 300 }

function parseSVGElements(svgString) {
  const parser = new DOMParser()
  const doc = parser.parseFromString(svgString, 'image/svg+xml')
  const svg = doc.querySelector('svg')
  return svg ? Array.from(svg.children).map(el => el.outerHTML) : []
}

function getElementLabel(outerHTML, labels) {
  const tag = outerHTML.match(/^<(\w+)/)?.[1] ?? ''
  return labels[tag] ?? labels.default
}


function DrawingCanvas({ drawing, savedPainting, onBack, onSaved }) {
  const { t } = useLang()
  const canvasRef = useRef(null)
  const isDrawing = useRef(false)
  const lastPos = useRef(null)
  const paintingId = useRef(savedPainting?.id ?? `${Date.now()}`)
  const history = useRef([])
  const [color, setColor] = useState('#e74c3c')
  const [brushSize, setBrushSize] = useState(8)
  const [showRef, setShowRef] = useState(true)
  const [saveLabel, setSaveLabel] = useState('Save')
  const [showBackPrompt, setShowBackPrompt] = useState(false)
  const [canUndo, setCanUndo] = useState(false)
  const [fillMode, setFillMode] = useState(false)
  const [eraserMode, setEraserMode] = useState(false)
  const [isDirty, setIsDirty] = useState(false)
  const [showDemo, setShowDemo] = useState(false)
  const [demoStep, setDemoStep] = useState(1)
  const [demoPlaying, setDemoPlaying] = useState(false)
  const [demoSpeed, setDemoSpeed] = useState('normal')

  const colors = [
    // Red
    '#ff6b6b', '#e74c3c', '#922b21',
    // Orange
    '#ffab76', '#e67e22', '#a04000',
    // Yellow
    '#fff176', '#f1c40f', '#b7950b',
    // Green
    '#82e0aa', '#2ecc71', '#1a7a47',
    // Teal
    '#76d7c4', '#1abc9c', '#0e7564',
    // Blue
    '#85c1e9', '#3498db', '#1a5276',
    // Purple
    '#c39bd3', '#9b59b6', '#5b2c6f',
    // Brown
    '#d2a679', '#a0522d', '#5d3217',
    // Black / Gray / White
    '#000000', '#888888', '#ffffff',
  ]

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    if (savedPainting?.imageData) {
      const img = new Image()
      img.onload = () => ctx.drawImage(img, 0, 0)
      img.src = savedPainting.imageData
    } else {
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
    }
  }, [])

  const demoElements = useMemo(() => parseSVGElements(drawing.svg), [drawing.svg])
  const demoTotal = demoElements.length

  useEffect(() => {
    if (!showDemo || !demoPlaying) return
    if (demoStep >= demoTotal) { setDemoPlaying(false); return }
    const id = setTimeout(() => setDemoStep(s => Math.min(s + 1, demoTotal)), SPEEDS[demoSpeed])
    return () => clearTimeout(id)
  }, [showDemo, demoPlaying, demoStep, demoSpeed, demoTotal])

  function getPos(e, canvas) {
    const rect = canvas.getBoundingClientRect()
    if (e.touches) {
      return { x: e.touches[0].clientX - rect.left, y: e.touches[0].clientY - rect.top }
    }
    return { x: e.clientX - rect.left, y: e.clientY - rect.top }
  }

  function saveSnapshot() {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    history.current.push(ctx.getImageData(0, 0, canvas.width, canvas.height))
    if (history.current.length > 50) history.current.shift()
    setCanUndo(true)
    setIsDirty(true)
  }

  function startDrawing(e) {
    saveSnapshot()
    isDrawing.current = true
    lastPos.current = getPos(e, canvasRef.current)
  }

  function draw(e) {
    if (!isDrawing.current) return
    e.preventDefault()
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const pos = getPos(e, canvas)
    ctx.beginPath()
    ctx.moveTo(lastPos.current.x, lastPos.current.y)
    ctx.lineTo(pos.x, pos.y)
    ctx.strokeStyle = eraserMode ? '#ffffff' : color
    ctx.lineWidth = brushSize
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.stroke()
    lastPos.current = pos
  }

  function stopDrawing() {
    isDrawing.current = false
    lastPos.current = null
  }

  function undo() {
    if (!history.current.length) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    ctx.putImageData(history.current.pop(), 0, 0)
    setCanUndo(history.current.length > 0)
  }

  function clearCanvas() {
    saveSnapshot()
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
  }

  function hexToRgb(hex) {
    const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
    return r ? { r: parseInt(r[1], 16), g: parseInt(r[2], 16), b: parseInt(r[3], 16) } : null
  }

  function handleFill(e) {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const { x, y } = getPos(e, canvas)
    const px = Math.floor(x)
    const py = Math.floor(y)
    const fill = hexToRgb(color)
    if (!fill) return

    saveSnapshot()

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
    const data = imageData.data
    const w = canvas.width
    const h = canvas.height
    const startIdx = (py * w + px) * 4
    const tr = data[startIdx], tg = data[startIdx + 1], tb = data[startIdx + 2], ta = data[startIdx + 3]

    // Nothing to do if clicking the same color
    if (tr === fill.r && tg === fill.g && tb === fill.b) return

    const tolerance = 32
    function matches(idx) {
      return (
        Math.abs(data[idx]     - tr) <= tolerance &&
        Math.abs(data[idx + 1] - tg) <= tolerance &&
        Math.abs(data[idx + 2] - tb) <= tolerance &&
        Math.abs(data[idx + 3] - ta) <= tolerance
      )
    }

    const visited = new Uint8Array(w * h)
    const stack = [px + py * w]
    while (stack.length) {
      const pos = stack.pop()
      if (visited[pos]) continue
      visited[pos] = 1
      const idx = pos * 4
      if (!matches(idx)) continue
      data[idx] = fill.r
      data[idx + 1] = fill.g
      data[idx + 2] = fill.b
      data[idx + 3] = 255
      const x = pos % w, y = Math.floor(pos / w)
      if (x > 0)     stack.push(pos - 1)
      if (x < w - 1) stack.push(pos + 1)
      if (y > 0)     stack.push(pos - w)
      if (y < h - 1) stack.push(pos + w)
    }
    ctx.putImageData(imageData, 0, 0)
  }

  function handleSave() {
    const canvas = canvasRef.current
    const imageData = canvas.toDataURL('image/png')
    const painting = {
      id: paintingId.current,
      drawingId: drawing.id,
      drawingName: drawing.name,
      drawingSvg: drawing.svg,
      imageData,
      savedAt: Date.now(),
    }
    savePainting(painting)
    onSaved()
    setIsDirty(false)
    setSaveLabel('Saved ✓')
    setTimeout(() => setSaveLabel('Save'), 2000)
  }

  function handleSaveAndBack() {
    handleSave()
    onBack()
  }

  function startDemo() {
    setShowRef(true)
    setShowDemo(true)
    setDemoStep(1)
    setDemoPlaying(true)
  }

  const drawingName = t.drawings[drawing.id] ?? drawing.name
  const partialDemoSvg = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">${demoElements.slice(0, demoStep).join('')}</svg>`
  const demoCurrentLabel = demoStep > 0 ? getElementLabel(demoElements[demoStep - 1], t.demoLabels) : ''

  return (
    <div className="app">
      <div className="top-bar">
        <button className="back-btn" onClick={() => isDirty ? setShowBackPrompt(true) : onBack()}>{t.back}</button>
        <h2 className="canvas-title">{t.drawingLabel(drawingName)}</h2>
        <div className="top-bar-right">
          <LangPicker />
          <button className="save-btn" onClick={handleSave}>{saveLabel === 'Save' ? t.save : t.saved}</button>
        </div>
      </div>

      <div className="toolbar">
        <div className="colors">
          {colors.map((c) => (
            <button
              key={c}
              className={`color-btn ${c === color ? 'active' : ''}`}
              style={{ backgroundColor: c }}
              onClick={() => { setColor(c); setEraserMode(false) }}
            />
          ))}
        </div>
        <div className="brush-sizes">
          {[4, 8, 16, 28].map((size) => (
            <button
              key={size}
              className={`size-btn ${size === brushSize ? 'active' : ''}`}
              onClick={() => setBrushSize(size)}
            >
              <span style={{ width: size, height: size, backgroundColor: color }} />
            </button>
          ))}
        </div>
        <button
          className={`tool-mode-btn fill-btn ${fillMode ? 'active' : ''}`}
          onClick={() => { setFillMode(f => !f); setEraserMode(false); isDrawing.current = false }}
        >{t.fill}</button>
        <button
          className={`tool-mode-btn eraser-btn ${eraserMode ? 'active' : ''}`}
          onClick={() => { setEraserMode(e => !e); setFillMode(false); isDrawing.current = false }}
        >{t.eraser}</button>
        <button className="undo-btn" onClick={undo} disabled={!canUndo}>{t.undo}</button>
        <button className="clear-btn" onClick={clearCanvas}>{t.clear}</button>
        <button className="demo-btn" onClick={startDemo}>{t.watchDemo}</button>
      </div>

      <div className="canvas-area">
        <canvas
          ref={canvasRef}
          className={`canvas ${fillMode ? 'fill-cursor' : eraserMode ? 'eraser-cursor' : ''}`}
          onMouseDown={fillMode ? handleFill : startDrawing}
          onMouseMove={fillMode ? undefined : draw}
          onMouseUp={fillMode ? undefined : stopDrawing}
          onMouseLeave={fillMode ? undefined : stopDrawing}
          onTouchStart={fillMode ? handleFill : startDrawing}
          onTouchMove={fillMode ? undefined : draw}
          onTouchEnd={fillMode ? undefined : stopDrawing}
        />

        <div className="reference-panel">
          {!showRef ? (
            <button className="ref-toggle" onClick={() => setShowRef(true)}>
              {showDemo ? t.watchDemo : t.reference}
            </button>
          ) : (
            <div className="ref-panel-inner">
              <div className="ref-tabs">
                <button
                  className={`ref-tab ${!showDemo ? 'active' : ''}`}
                  onClick={() => setShowDemo(false)}
                  title={t.reference}
                >👁</button>
                <button
                  className={`ref-tab ${showDemo ? 'active' : ''}`}
                  onClick={() => setShowDemo(true)}
                  title={t.watchDemo}
                >🎬</button>
                <button className="ref-hide-btn" onClick={() => setShowRef(false)}>✕</button>
              </div>
              <div
                className="ref-image"
                dangerouslySetInnerHTML={{ __html: showDemo ? partialDemoSvg : drawing.svg }}
              />
              {showDemo && (
                <div className="demo-inline">
                  <div className="demo-inline-info">
                    <span className="demo-inline-step">{t.demoStep(demoStep, demoTotal)}</span>
                    <span className="demo-inline-label">{demoCurrentLabel}</span>
                  </div>
                  <div className="demo-inline-controls">
                    <button className="demo-mini-btn" onClick={() => setDemoStep(s => Math.max(s - 1, 1))} disabled={demoStep <= 1}>◀</button>
                    <button className="demo-mini-btn" onClick={() => {
                      if (demoStep >= demoTotal) { setDemoStep(1); setDemoPlaying(true) }
                      else setDemoPlaying(p => !p)
                    }}>{demoPlaying ? '⏸' : '▶'}</button>
                    <button className="demo-mini-btn" onClick={() => setDemoStep(s => Math.min(s + 1, demoTotal))} disabled={demoStep >= demoTotal}>▶▶</button>
                  </div>
                  <div className="demo-speed-btns">
                    {['slow', 'normal', 'fast'].map(s => (
                      <button key={s} className={`demo-speed-btn ${demoSpeed === s ? 'active' : ''}`} onClick={() => setDemoSpeed(s)}>
                        {t['demo' + s.charAt(0).toUpperCase() + s.slice(1)]}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {showBackPrompt && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-emoji">🎨</div>
            <h2 className="modal-title">{t.savePromptTitle}</h2>
            <p className="modal-msg">{t.savePromptMsg}</p>
            <div className="modal-actions">
              <button className="modal-btn save-and-back" onClick={handleSaveAndBack}>{t.saveAndBack}</button>
              <button className="modal-btn leave" onClick={onBack}>{t.leaveWithout}</button>
              <button className="modal-btn cancel" onClick={() => setShowBackPrompt(false)}>{t.keepDrawing}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function App() {
  const { t } = useLang()
  const [screen, setScreen] = useState('home')
  const [selected, setSelected] = useState(null)
  const [savedPainting, setSavedPainting] = useState(null)
  const [paintingsVersion, setPaintingsVersion] = useState(0)

  function handleSelect(drawing) {
    setSelected(drawing)
    setSavedPainting(null)
    setScreen('canvas')
  }

  function handleResume(painting) {
    setSelected({ id: painting.drawingId, name: painting.drawingName, svg: painting.drawingSvg })
    setSavedPainting(painting)
    setScreen('canvas')
  }

  function handleSaved() {
    setPaintingsVersion((v) => v + 1)
  }

  return (
    <div dir={t.dir}>
      {screen === 'canvas' ? (
        <DrawingCanvas
          drawing={selected}
          savedPainting={savedPainting}
          onBack={() => setScreen('home')}
          onSaved={handleSaved}
        />
      ) : (
        <HomeScreen onSelect={handleSelect} onResume={handleResume} paintingsVersion={paintingsVersion} />
      )}
    </div>
  )
}
