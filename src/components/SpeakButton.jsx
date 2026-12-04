import { useEffect, useState } from 'react'
import { useLocale } from '../locale.jsx'
import { IconSpeaker } from './Icons.jsx'

function pickVoice(voices, locale) {
  const want = locale === 'en' ? 'en' : 'zh'
  return (
    voices.find((v) => v.lang?.toLowerCase().startsWith(want)) ||
    null
  )
}

export default function SpeakButton({ text, label }) {
  const { locale, t } = useLocale()
  const buttonLabel = label || t('朗讀', 'Read aloud')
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
    const voice = pickVoice(window.speechSynthesis.getVoices(), locale)
    if (voice) utterance.voice = voice
    utterance.lang = voice?.lang || (locale === 'en' ? 'en' : 'zh-HK')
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
      {speaking ? t('停止朗讀', 'Stop') : buttonLabel}
    </button>
  )
}
