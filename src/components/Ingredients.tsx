import { Check, RotateCcw } from 'lucide-react'
import {
  ingredientGroups,
  quantityFor,
  type Portions,
} from '../data/recipe'

type IngredientsProps = {
  portions: Portions
  checked: Record<string, boolean>
  completedCount: number
  totalCount: number
  onToggle: (id: string) => void
  onReset: () => void
}

export function Ingredients({
  portions,
  checked,
  completedCount,
  totalCount,
  onToggle,
  onReset,
}: IngredientsProps) {
  return (
    <section id="ingredienser" className="scroll-mt-44">
      <div className="mb-4 flex items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-3xl font-semibold text-ink">
            Ingredienser
          </h2>
          <p className="mt-1 text-sm text-muted tabular-nums">
            {completedCount} av {totalCount} klara
          </p>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-hairline bg-card px-4 text-sm font-semibold text-ink"
        >
          <RotateCcw className="size-4" />
          Återställ
        </button>
      </div>

      <div className="space-y-4">
        {ingredientGroups.map((group) => (
          <div
            key={group.id}
            className="rounded-[24px] border border-hairline bg-card p-4 shadow-[0_10px_30px_rgba(31,23,18,0.04)]"
          >
            <h3 className="mb-3 text-sm font-semibold tracking-[0.12em] text-amber uppercase">
              {group.title}
              {group.id === 'olglaze' ? ' (ugnsbakningen)' : ''}
            </h3>
            <ul className="space-y-2">
              {group.items.map((item) => {
                const isChecked = Boolean(checked[item.id])
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onToggle(item.id)}
                      className={`flex min-h-12 w-full items-start gap-3 rounded-2xl border px-3 py-3 text-left ${
                        isChecked
                          ? 'border-hairline bg-[#f3eee6] opacity-70'
                          : 'border-hairline bg-parchment'
                      }`}
                    >
                      <span
                        className={`mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full border ${
                          isChecked
                            ? 'border-sage bg-sage text-[#faf6f0]'
                            : 'border-[#d9cbb8] bg-card'
                        }`}
                      >
                        {isChecked ? <Check className="size-3.5" /> : null}
                      </span>
                      <span className="min-w-0">
                        <span
                          className={`block text-[15px] font-semibold text-ink ${
                            isChecked ? 'line-through' : ''
                          }`}
                        >
                          {item.name}
                        </span>
                        <span className="mt-0.5 block text-sm leading-relaxed text-muted tabular-nums">
                          {quantityFor(item, portions)}
                        </span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
            {group.notes?.map((note) => (
              <p
                key={note}
                className="mt-3 rounded-2xl bg-[#f3eee6] px-3 py-3 text-sm leading-relaxed text-crust"
              >
                {note}
              </p>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
