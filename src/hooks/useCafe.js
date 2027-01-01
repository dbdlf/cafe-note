import { useCallback } from 'react'
import { fetchCafe } from '../lib/cafes'
import { useAsyncData } from './useAsyncData'

/** 카페 한 곳. id가 바뀌면 새로 가져온다. */
export function useCafe(id) {
  const load = useCallback(() => fetchCafe(id), [id])
  return useAsyncData(load)
}
