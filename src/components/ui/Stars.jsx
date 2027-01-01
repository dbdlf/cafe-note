import { useId } from 'react'

const SCORES = [1, 2, 3, 4, 5]

/** 별점 보여 주기 */
export function Stars({ rating }) {
  return (
    <span className="stars" role="img" aria-label={rating ? `별점 ${rating}점` : '별점 없음'}>
      {SCORES.map((score) => (
        <span key={score} className={score <= rating ? 'star star--on' : 'star'}>
          ★
        </span>
      ))}
    </span>
  )
}

/** 별점 고르기. 라디오 버튼이라 키보드 화살표로도 고를 수 있다. */
export function StarsInput({ label, value, error, onChange }) {
  const id = useId()
  return (
    <fieldset className="field stars-input" aria-describedby={error ? `${id}-error` : undefined}>
      <legend>{label}</legend>
      <div className="stars">
        {SCORES.map((score) => (
          <label key={score} className={score <= value ? 'star star--on' : 'star'}>
            <input
              type="radio"
              name={id}
              value={score}
              checked={score === value}
              onChange={() => onChange(score)}
              aria-label={`${score}점`}
            />
            <span aria-hidden="true">★</span>
          </label>
        ))}
      </div>
      {error && (
        <p id={`${id}-error`} className="field__error">
          {error}
        </p>
      )}
    </fieldset>
  )
}
