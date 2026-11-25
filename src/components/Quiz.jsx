import { useState } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

export default function Quiz({ lessonId, questions }) {
  const [resilience, setResilience] = useLocalStorage('noah-ark-resilience', { scores: {} })
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const saved = resilience.scores?.[lessonId]
  const score = questions.reduce((sum, item, index) => (
    sum + (answers[index] === item.answer ? 1 : 0)
  ), 0)

  const submit = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const next = {}
    questions.forEach((_, index) => {
      next[index] = Number(data.get(`q-${index}`))
    })
    const nextScore = questions.reduce((sum, item, index) => (
      sum + (next[index] === item.answer ? 1 : 0)
    ), 0)
    setAnswers(next)
    setSubmitted(true)
    setResilience({
      scores: { ...resilience.scores, [lessonId]: nextScore },
    })
  }

  return (
    <form className="quiz no-print" onSubmit={submit}>
      <h2>三題小測驗</h2>
      <p className="muted">分數只保存在本機，作為你的私人復原力紀錄，不會分享到社交平台。</p>
      {questions.map((item, index) => (
        <fieldset key={item.q}>
          <legend className="legend">{index + 1}. {item.q}</legend>
          <div className="choice-grid">
            {item.options.map((option, optionIndex) => {
              const correct = submitted && optionIndex === item.answer
              const wrong = submitted && answers[index] === optionIndex && optionIndex !== item.answer
              return (
                <label
                  className="choice"
                  key={option}
                  style={correct ? { borderColor: 'var(--ok)' } : wrong ? { borderColor: 'var(--accent)' } : undefined}
                >
                  <input
                    type="radio"
                    name={`q-${index}`}
                    value={optionIndex}
                    required
                    checked={answers[index] === optionIndex}
                    onChange={() => {
                      setSubmitted(false)
                      setAnswers((prev) => ({ ...prev, [index]: optionIndex }))
                    }}
                  />
                  <span>{option}</span>
                </label>
              )
            })}
          </div>
        </fieldset>
      ))}
      <div className="toolbar">
        <button className="btn btn-secondary" type="submit">提交答案</button>
        {(submitted || typeof saved === 'number') && (
          <span className="score-pill">本課得分：{submitted ? score : saved}/3</span>
        )}
      </div>
    </form>
  )
}
