import { useEffect, useState } from 'react'
import { IconSpeaker } from './Icons.jsx'

function pickVoice(voices) {
  return (
    voices.find((v) => v.lang === 'zh-HK') ||
    voices.find((v) => v.lang === 'zh-TW') ||
    voices.find((v) => v.lang?.toLowerCase().startsWith('zh')) ||
    null
  )
}

export default function SpeakButton({ text, label = '朗讀' }) {
  const [speaking, setSpeaking] = useState(false)

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel()
      }
    }
  }, [])

  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window

  const toggle = () => {
    if (!supported || !text) return
    if (speaking) {
      window.speechSynthesis.cancel()
      setSpeaking(false)
      return
    }
    const utterance = new SpeechSynthesisUtterance(text)
    const voice = pickVoice(window.speechSynthesis.getVoices())
    if (voice) utterance.voice = voice
    utterance.lang = voice?.lang || 'zh-TW'
    utterance.rate = 0.95
    utterance.onend = () => setSpeaking(false)
    utterance.onerror = () => setSpeaking(false)
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(utterance)
    setSpeaking(true)
  }

  if (!supported) return null

  return (
    <button
      type="button"
      className="speak-btn no-print"
      aria-pressed={speaking}
      onClick={toggle}
    >
      <IconSpeaker />
      {speaking ? '停止朗讀' : label}
    </button>
  )
}
