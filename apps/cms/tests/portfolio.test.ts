/**
 * TESTS DU PORTFOLIO (/portfolio) : page envoyée aux prospects. Modèles fictifs seulement, liens et captures valides.
 */
import { describe, expect, it } from 'vitest'

import { GET as getImage } from '@/app/(frontend)/portfolio/img/[name]/route'
import { GET } from '@/app/(frontend)/portfolio/route'
import { CASTELLE_SLUG } from '@/sites/domaine-equestre-castelle/seed'
import { PARAGUY_SLUG } from '@/sites/ecuries-paraguy/seed'

const page = async () => (await GET(new Request('https://cms.test/portfolio'))).text()

describe('Portfolio', () => {
  it('mène aux trois modèles fictifs, jamais aux vraies structures', async () => {
    const html = await page()
    const links = [...html.matchAll(/href="\/sites\/([^"]+)"/g)].map((m) => m[1])
    expect(links).toEqual([PARAGUY_SLUG, 'haras-montesugui', CASTELLE_SLUG])
    expect(html).not.toMatch(/Poigny|Sourdun|Castelle|Caraminho/i)
    expect(html).not.toContain('{{')
  })

  it('toutes les captures existent', async () => {
    const names = new Set([...(await page()).matchAll(/\/portfolio\/img\/([a-z-]+\.webp)/g)].map((m) => m[1]))
    expect(names.size).toBe(9)
    for (const name of names) {
      const res = await getImage(new Request('https://cms.test/'), { params: Promise.resolve({ name }) })
      expect(res.status).toBe(200)
      expect(res.headers.get('content-type')).toBe('image/webp')
    }
    expect((await getImage(new Request('https://cms.test/'), { params: Promise.resolve({ name: 'constructor' }) })).status).toBe(404)
  })
})
