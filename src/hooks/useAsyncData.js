import { useCallback, useEffect, useState } from 'react'

/**
 * 비동기 조회의 로딩·성공·실패를 한곳에서 관리한다.
 *
 * load는 Promise를 돌려주는 함수다. load가 바뀌면 다시 요청하므로
 * 부르는 쪽에서 useCallback으로 고정해야 한다(안 그러면 렌더링마다 요청한다).
 */
export function useAsyncData(load) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState(null)

  useEffect(() => {
    // 응답이 오기 전에 다른 화면으로 가거나 id가 바뀌면, 늦게 온 옛 응답은 버린다.
    let ignore = false
    load().then(
      (data) => !ignore && setResult({ load, attempt, data, error: null }),
      (error) => !ignore && setResult({ load, attempt, data: null, error }),
    )
    return () => {
      ignore = true
    }
  }, [load, attempt])

  // "지금 요청"의 결과가 아직 없으면 로딩이다. 로딩을 따로 state로 두지 않아서
  // id가 바뀐 순간 이전 데이터가 잠깐 보이는 일이 없다.
  const isLoading = result?.load !== load || result.attempt !== attempt
  const reload = useCallback(() => setAttempt((count) => count + 1), [])

  return {
    isLoading,
    data: isLoading ? null : result.data,
    error: isLoading ? null : result.error,
    reload,
  }
}
