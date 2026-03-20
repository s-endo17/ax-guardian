import type { AudienceMember, ClearanceLevel, DisclosureContext } from './types'
import { CLEARANCE_ORDER } from './types'

/**
 * Resolve the effective clearance from a list of audience members.
 * Returns the lowest clearance level among all members.
 */
export function resolveEffectiveClearance(audience: AudienceMember[]): ClearanceLevel {
  if (audience.length === 0) return 'low'

  let min: ClearanceLevel = audience[0]!.clearance
  for (const member of audience) {
    if (CLEARANCE_ORDER[member.clearance] < CLEARANCE_ORDER[min]) {
      min = member.clearance
    }
  }
  return min
}

/**
 * Create a disclosure context from channel and audience information.
 * Automatically resolves the effective clearance.
 */
export function createDisclosureContext(params: {
  channel: string
  audience: AudienceMember[]
}): DisclosureContext {
  return {
    channel: params.channel,
    audience: params.audience,
    effectiveClearance: resolveEffectiveClearance(params.audience),
  }
}
