import { htmlResponse } from '@/sites/http'
import { portfolioTemplate } from '@/sites/portfolio/template'
import { escapeHTML } from '@/utilities/serverURL'

export const dynamic = 'force-dynamic'

/** Portfolio des modèles de sites, à envoyer aux prospects. */
export function GET(req: Request) {
  const origin = (process.env.PUBLIC_SERVER_URL || new URL(req.url).origin).replace(/\/$/, '')
  return htmlResponse(portfolioTemplate.replaceAll('{{ORIGIN}}', escapeHTML(origin)))
}
