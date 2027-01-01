import { useForm } from '../../hooks/useForm'
import { useSubmit } from '../../hooks/useSubmit'
import { CATEGORIES } from '../../lib/categories'
import { LIMITS, validateCafe } from '../../lib/validateCafe'
import { Button } from '../ui/Button'
import { Input, Select, TextArea } from '../ui/Field'
import { FormError } from '../ui/FormError'
import { StarsInput } from '../ui/Stars'
import { CafeSummary } from './CafeCard'

/**
 * 등록·수정이 같이 쓰는 폼. 무엇을 저장하고 어디로 갈지는 페이지가 onSave로 정한다.
 * onSave가 실패(reject)하면 입력한 내용을 그대로 둔 채 에러를 보여 준다.
 */
export function CafeForm({ initialValues, submitLabel, onSave }) {
  const { values, errors, setValue, register, handleSubmit } = useForm(initialValues, validateCafe)
  const { isSubmitting, error, submit } = useSubmit(onSave)

  return (
    <div className="form-layout">
      <form className="panel" onSubmit={handleSubmit(submit)} noValidate>
        <Input label="카페 이름 (필수)" placeholder="예: 모퉁이 커피" {...register('name')} />
        <Input label="동네 (필수)" placeholder="예: 연남동" {...register('area')} />
        <Select label="분류" options={CATEGORIES} {...register('category')} />
        <StarsInput
          label="별점 (필수)"
          value={values.rating}
          error={errors.rating}
          onChange={(rating) => setValue('rating', rating)}
        />
        <TextArea
          label="기록 (필수)"
          placeholder="무엇을 마셨고 어떤 점이 좋았나요?"
          hint={`${values.memo.trim().length} / ${LIMITS.memo}자`}
          {...register('memo')}
        />
        <FormError error={error} />
        <Button type="submit" isLoading={isSubmitting} loadingLabel="저장 중…">
          {submitLabel}
        </Button>
      </form>

      <section aria-label="미리보기">
        <h2 className="section-title">미리보기</h2>
        <div className="card">
          <CafeSummary cafe={values} />
        </div>
      </section>
    </div>
  )
}
