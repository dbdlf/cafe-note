/** 페이지 제목과 브라우저 탭 제목을 같이 바꾼다. children은 오른쪽 버튼 자리. */
export function PageHeader({ title, description, children }) {
  return (
    <div className="page-header">
      <title>{`${title} | 카페 수첩`}</title>
      <div>
        <h1>{title}</h1>
        {description && <p className="muted">{description}</p>}
      </div>
      {children}
    </div>
  )
}
