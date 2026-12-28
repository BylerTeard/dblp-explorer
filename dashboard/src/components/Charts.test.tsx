import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import { CompareChart } from './Charts'

test('a venue without dated papers is identified instead of plotting zeroes', () => {
  const data = [{ venue: 'VLDB', year: 2020, count: 3 }]
  const html = renderToStaticMarkup(<CompareChart data={data} names={['VLDB', 'Other venue']} />)
  expect(html).toContain('Other venue has no dated papers')
  expect(html).toContain('Check the venue name or choose another venue.')
})

test('a missing year history for the open venue is independent of the comparison choice', () => {
  const data = [{ venue: 'VLDB', year: 2020, count: 3 }]
  const html = renderToStaticMarkup(<CompareChart data={data} names={['Open venue', 'VLDB']} />)
  expect(html).toContain('Open venue has no dated papers')
  expect(html).not.toContain('choose another venue')
})
