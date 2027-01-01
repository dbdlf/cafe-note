import { useState } from 'react'

/**
 * controlled input 폼의 값과 에러를 관리한다.
 * 에러는 한 번 벗어난 칸(touched)이나 제출을 시도한 뒤에만 보여 준다.
 */
export function useForm(initialValues, validate) {
  const [values, setValues] = useState(initialValues)
  const [touched, setTouched] = useState({})
  const [wasSubmitted, setWasSubmitted] = useState(false)

  // 에러는 values에서 계산할 수 있으므로 state로 따로 두지 않는다.
  const allErrors = validate(values)
  const errors = Object.fromEntries(
    Object.entries(allErrors).filter(([field]) => wasSubmitted || touched[field]),
  )

  function setValue(field, value) {
    setValues((previous) => ({ ...previous, [field]: value }))
  }

  /** <Input {...register('name')} />처럼 입력 칸에 필요한 prop을 한 번에 넘긴다. */
  function register(field) {
    return {
      name: field,
      value: values[field],
      error: errors[field],
      onChange: (event) => setValue(field, event.target.value),
      onBlur: () => setTouched((previous) => ({ ...previous, [field]: true })),
    }
  }

  function handleSubmit(onValid) {
    return (event) => {
      event.preventDefault()
      setWasSubmitted(true)
      const [firstInvalid] = Object.keys(allErrors)
      if (!firstInvalid) return onValid(values)
      // 에러가 화면 밖에 있어도 알 수 있게 첫 번째 문제 칸으로 옮긴다.
      event.currentTarget.elements.namedItem(firstInvalid)?.focus()
    }
  }

  return { values, errors, setValue, register, handleSubmit }
}
