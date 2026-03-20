/**
 * Clearance levels for disclosure control.
 * Ordered: low < medium < high
 */
export type ClearanceLevel = 'low' | 'medium' | 'high'

export const CLEARANCE_ORDER: Record<ClearanceLevel, number> = {
  low: 0,
  medium: 1,
  high: 2,
}

export interface ResourcePolicy {
  /** Required clearance to access this resource */
  access: ClearanceLevel
  /** Required clearance to disclose this resource to others */
  disclosure: ClearanceLevel
}

export interface RoleDefinition {
  clearance: ClearanceLevel
}

export interface GovernancePolicy {
  resources: Record<string, ResourcePolicy>
  roles: Record<string, RoleDefinition>
}

export interface AudienceMember {
  userId: string
  role: string
  clearance: ClearanceLevel
}

export interface DisclosureContext {
  /** Channel identifier, e.g. "slack:#sales-team" */
  channel: string
  /** All audience members who will see the response */
  audience: AudienceMember[]
  /** Lowest clearance among audience members — the effective ceiling */
  effectiveClearance: ClearanceLevel
}
