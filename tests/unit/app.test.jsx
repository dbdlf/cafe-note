// 라우트 전체를 띄워 사용자가 하는 대로 누른다. Firebase를 부르는 lib 두 개만 가짜로 바꾼다.
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { AuthProvider } from '../../src/contexts/AuthProvider'
import { ToastProvider } from '../../src/contexts/ToastProvider'
import * as authApi from '../../src/lib/auth'
import * as cafesApi from '../../src/lib/cafes'
import * as categories from '../../src/lib/categories'
import { routes } from '../../src/routes'

vi.mock('../../src/lib/auth')
vi.mock('../../src/lib/cafes')

const ME = { uid: 'me', email: 'me@example.com', nickname: '나' }
const cafe = (id, change = {}) => ({
  id,
  name: `카페 ${id}`,
  area: '연남동',
  category: 'work',
  rating: 4,
  memo: '조용하다',
  ownerId: 'me',
  ownerName: '나',
  createdAt: new Date(2026, 0, Number(id)),
  updatedAt: new Date(2026, 0, Number(id)),
  ...change,
})

let changeUser
function open(path, user = ME) {
  authApi.watchUser.mockImplementation((onChange) => {
    changeUser = onChange
    onChange(user)
    return () => {}
  })
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  render(
    <ToastProvider>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </ToastProvider>,
  )
  return { router, user: userEvent.setup() }
}

beforeEach(() => {
  vi.resetAllMocks()
  window.scrollTo = vi.fn()
  cafesApi.fetchCafes.mockResolvedValue([cafe('2'), cafe('1', { category: 'coffee' })])
  cafesApi.fetchCafe.mockResolvedValue(cafe('1'))
  cafesApi.fetchCafesByOwner.mockResolvedValue([cafe('1')])
})

describe('목록', () => {
  it('로딩을 보여 준 뒤 카드를 그린다', async () => {
    open('/cafes')
    expect(screen.getByText('불러오는 중입니다…')).toBeInTheDocument()
    expect(await screen.findByRole('link', { name: /카페 1/ })).toHaveAttribute('href', '/cafes/1')
  })

  it('비어 있으면 빈 상태를 보여 준다', async () => {
    cafesApi.fetchCafes.mockResolvedValue([])
    open('/cafes')
    expect(await screen.findByText('표시할 데이터가 없습니다.')).toBeInTheDocument()
  })

  it('실패하면 에러를 보여 주고, 다시 시도하면 목록이 나온다', async () => {
    cafesApi.fetchCafes.mockRejectedValueOnce(new Error('끊김'))
    const { user } = open('/cafes')
    expect(await screen.findByRole('alert')).toHaveTextContent('요청에 실패했습니다. 다시 시도하세요.')
    await user.click(screen.getByRole('button', { name: '다시 시도' }))
    expect(await screen.findByText('카페 1')).toBeInTheDocument()
  })

  it('분류와 검색으로 목록이 바뀌고, 조건을 지우면 돌아온다', async () => {
    const { user } = open('/cafes')
    await user.selectOptions(await screen.findByLabelText('분류'), 'coffee')
    expect(screen.queryByText('카페 2')).not.toBeInTheDocument()
    await user.type(screen.getByLabelText('검색'), '없는 말')
    expect(screen.getByText('조건에 맞는 카페가 없습니다.')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: '조건 지우기' }))
    expect(screen.getByText('카페 2')).toBeInTheDocument()
  })

  it('검색어를 쳐도 그대로인 카드는 다시 그리지 않는다 (React.memo)', async () => {
    const { user } = open('/cafes')
    const input = await screen.findByLabelText('검색')
    const spy = vi.spyOn(categories, 'categoryLabel') // 카드가 그려질 때마다 한 번 불린다
    await user.type(input, '카페')
    expect(input).toHaveValue('카페')
    expect(spy).not.toHaveBeenCalled()
  })
})

describe('라우팅', () => {
  it('없는 주소는 Not Found를 보여 준다', () => {
    open('/없는-주소')
    expect(screen.getByRole('heading', { name: '페이지를 찾을 수 없습니다' })).toBeInTheDocument()
  })

  it('로그인하지 않으면 보호 라우트에서 로그인으로 보내고, 로그인하면 원래 가려던 곳으로 간다', async () => {
    const { router, user } = open('/cafes/new', null)
    expect(router.state.location.pathname).toBe('/login')
    authApi.signIn.mockImplementation(async () => changeUser(ME))
    await user.type(screen.getByLabelText('이메일'), 'me@example.com')
    await user.type(screen.getByLabelText('비밀번호'), '123456')
    await user.click(screen.getByRole('button', { name: '로그인' }))
    await waitFor(() => expect(router.state.location.pathname).toBe('/cafes/new'))
  })

  it('로그아웃하면 내 기록에서 로그인으로 나간다', async () => {
    const { router, user } = open('/profile')
    expect(await screen.findByText(/1곳 · 평균 별점 4.0/)).toBeInTheDocument()
    authApi.signOut.mockImplementation(async () => changeUser(null))
    await user.click(screen.getByRole('button', { name: '로그아웃' }))
    await waitFor(() => expect(router.state.location.pathname).toBe('/login'))
  })
})

describe('등록', () => {
  async function fill(user) {
    await user.type(screen.getByLabelText(/카페 이름/), '모퉁이')
    await user.type(screen.getByLabelText(/동네/), '망원동')
    await user.click(screen.getByRole('radio', { name: '5점' }))
    await user.type(screen.getByLabelText(/^기록/), '라떼가 좋다')
  }

  it('빈 칸이 있으면 저장하지 않고 칸 옆에 에러를 보여 준다', async () => {
    const { user } = open('/cafes/new')
    await user.click(screen.getByRole('button', { name: '저장' }))
    expect(screen.getByLabelText(/카페 이름/)).toHaveAccessibleDescription('카페 이름을 입력하세요.')
    expect(screen.getByText('별점을 선택하세요.')).toBeInTheDocument()
    expect(screen.getByLabelText(/카페 이름/)).toHaveFocus()
    expect(cafesApi.createCafe).not.toHaveBeenCalled()
  })

  it('입력하면 미리보기가 따라 바뀐다', async () => {
    const { user } = open('/cafes/new')
    await fill(user)
    const preview = within(screen.getByRole('region', { name: '미리보기' }))
    expect(preview.getByText('모퉁이')).toBeInTheDocument()
    expect(preview.getByRole('img', { name: '별점 5점' })).toBeInTheDocument()
  })

  it('저장 중에는 버튼이 잠기고, 끝나면 상세로 가서 알림을 띄운다', async () => {
    let finish
    cafesApi.createCafe.mockImplementation(() => new Promise((resolve) => (finish = resolve)))
    const { router, user } = open('/cafes/new')
    await fill(user)
    await user.click(screen.getByRole('button', { name: '저장' }))
    expect(screen.getByRole('button', { name: '저장 중…' })).toBeDisabled()
    finish('1')
    await waitFor(() => expect(router.state.location.pathname).toBe('/cafes/1'))
    expect(screen.getByText('기록을 저장했습니다.')).toBeInTheDocument()
  })

  it('저장이 실패하면 에러를 보여 주고 입력한 내용은 남긴다', async () => {
    cafesApi.createCafe.mockRejectedValue(new Error('끊김'))
    const { user } = open('/cafes/new')
    await fill(user)
    await user.click(screen.getByRole('button', { name: '저장' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('요청에 실패했습니다')
    expect(screen.getByLabelText(/카페 이름/)).toHaveValue('모퉁이')
  })
})

describe('상세·수정·삭제', () => {
  it('남의 기록에는 수정·삭제가 없고, 수정 주소로 들어가도 막는다', async () => {
    cafesApi.fetchCafe.mockResolvedValue(cafe('1', { ownerId: 'other' }))
    const { router } = open('/cafes/1')
    await screen.findByRole('heading', { name: '카페 1' })
    expect(screen.queryByRole('button', { name: '삭제' })).not.toBeInTheDocument()
    await router.navigate('/cafes/1/edit')
    expect(await screen.findByRole('alert')).toHaveTextContent('권한이 없습니다')
  })

  it('수정 폼은 기존 값으로 시작하고 저장하면 상세로 간다', async () => {
    const { router, user } = open('/cafes/1/edit')
    const name = await screen.findByLabelText(/카페 이름/)
    expect(name).toHaveValue('카페 1')
    await user.clear(name)
    await user.type(name, '새 이름')
    await user.click(screen.getByRole('button', { name: '수정' }))
    await waitFor(() => expect(router.state.location.pathname).toBe('/cafes/1'))
    expect(cafesApi.updateCafe).toHaveBeenCalledWith('1', expect.objectContaining({ name: '새 이름' }))
  })

  it('확인 창에서 삭제하면 목록으로 간다', async () => {
    const { router, user } = open('/cafes/1')
    await user.click(await screen.findByRole('button', { name: '삭제' }))
    const dialog = within(screen.getByRole('dialog'))
    await user.click(dialog.getByRole('button', { name: '삭제' }))
    await waitFor(() => expect(router.state.location.pathname).toBe('/cafes'))
    expect(cafesApi.deleteCafe).toHaveBeenCalledWith('1')
  })
})
