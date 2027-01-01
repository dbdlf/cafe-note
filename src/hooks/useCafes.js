import { useCallback } from 'react'
import { fetchCafes, fetchCafesByOwner } from '../lib/cafes'
import { useAsyncData } from './useAsyncData'

/** 카페 목록. ownerId를 주면 그 사람이 쓴 기록만 가져온다. */
export function useCafes(ownerId) {
  const load = useCallback(() => (ownerId ? fetchCafesByOwner(ownerId) : fetchCafes()), [ownerId])
  return useAsyncData(load)
}
