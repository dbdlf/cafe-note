import { act, renderHook, waitFor } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import { useAsyncData } from '../../src/hooks/useAsyncData'
import { useSubmit } from '../../src/hooks/useSubmit'

it('로딩 → 성공으로 바뀐다', async () => {
  const load = vi.fn().mockResolvedValue('내용')
  const { result } = renderHook(() => useAsyncData(load))

  expect(result.current).toMatchObject({ isLoading: true, data: null })
  await waitFor(() => expect(result.current).toMatchObject({ isLoading: false, data: '내용' }))
  expect(load).toHaveBeenCalledTimes(1)
})

it('실패하면 error를 주고, reload하면 다시 요청한다', async () => {
  const load = vi.fn().mockRejectedValueOnce(new Error('끊김')).mockResolvedValueOnce('내용')
  const { result } = renderHook(() => useAsyncData(load))

  await waitFor(() => expect(result.current.error).toBeInstanceOf(Error))
  act(() => result.current.reload())
  expect(result.current).toMatchObject({ isLoading: true, error: null })
  await waitFor(() => expect(result.current.data).toBe('내용'))
})

it('늦게 도착한 이전 요청의 응답은 버린다', async () => {
  let finishOld
  const loadOld = () => new Promise((resolve) => (finishOld = resolve))
  const loadNew = () => Promise.resolve('새 데이터')
  const { result, rerender } = renderHook(({ load }) => useAsyncData(load), { initialProps: { load: loadOld } })

  rerender({ load: loadNew })
  await waitFor(() => expect(result.current.data).toBe('새 데이터'))
  await act(async () => finishOld('옛 데이터'))
  expect(result.current.data).toBe('새 데이터')
})

it('제출이 실패하면 false와 error를 남기고 진행 중 상태를 끝낸다', async () => {
  const { result } = renderHook(() => useSubmit(() => Promise.reject(new Error('끊김'))))
  let succeeded
  await act(async () => (succeeded = await result.current.submit()))
  expect(succeeded).toBe(false)
  expect(result.current).toMatchObject({ isSubmitting: false, error: expect.any(Error) })
})
