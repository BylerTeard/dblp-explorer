import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import { CompareChart } from './Charts'

test('a venue without dated papers is identified instead of plotting zeroes', () => {
  const data = [{ venue: 'VLDB', year: 2020, count: 3 }]
  const html = renderToStaticMarkup(<CompareChart data={data} names={['VLDB', 'Other venue']} />)
  expect(html).toContain('Other venue has no dated papers')
})
