import type { AgentCard } from '../agent/agent-card'

const cardCache = new Map<string, { card: AgentCard; fetchedAt: number }>()

const CACHE_TTL_MS = 5 * 60 * 1000 // 5 minutes

/**
 * Fetch an Agent Card from the well-known URL.
 * Results are cached for 5 minutes.
 */
export async function fetchAgentCard(baseUrl: string): Promise<AgentCard> {
  const cached = cardCache.get(baseUrl)
  if (cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
    return cached.card
  }

  const url = new URL('/.well-known/agent.json', baseUrl).href
  const response = await fetch(url)

  if (!response.ok) {
    throw new Error(`Failed to fetch Agent Card from ${url}: ${response.status}`)
  }

  const card = (await response.json()) as AgentCard
  cardCache.set(baseUrl, { card, fetchedAt: Date.now() })
  return card
}

/**
 * Clear the Agent Card cache (useful for testing).
 */
export function clearAgentCardCache(): void {
  cardCache.clear()
}
