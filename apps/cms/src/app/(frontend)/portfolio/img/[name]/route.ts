import { portfolioImages } from '@/sites/portfolio/images'

/** Captures des modèles affichées sur /portfolio. */
export async function GET(_req: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params
  const key = name.replace(/\.webp$/, '')
  if (!Object.hasOwn(portfolioImages, key)) return new Response('Introuvable', { status: 404 })
  return new Response(new Uint8Array(Buffer.from(portfolioImages[key], 'base64')), {
    headers: { 'content-type': 'image/webp', 'cache-control': 'public, max-age=86400' },
  })
}
