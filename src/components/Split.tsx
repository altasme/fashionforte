import { createElement, Fragment } from 'react'

type Props = { text: string; as?: 'h2' | 'h3' | 'p'; className?: string; id?: string }

/** A heading whose words rise from masks. The words stay real text, readable without script. */
export function Split({ text, as = 'h2', className, id }: Props) {
  const words = text.split(' ')
  return createElement(
    as,
    { className, id, 'data-split': '' },
    words.map((w, i) => (
      <Fragment key={i}>
        <span className="w"><span>{w}</span></span>
        {i < words.length - 1 ? ' ' : null}
      </Fragment>
    )),
  )
}
