declare const __VERSION__: string | undefined
export const VERSION: string = typeof __VERSION__ !== 'undefined' ? __VERSION__ : '0.0.0-dev'

export type { AgentCard } from './agent/agent-card'
export { generateAgentCard } from './agent/agent-card'
// ── Resident Agent (Server) ──
export { createResidentAgent } from './agent/resident-agent'
export type {
  ResidentAgent,
  ResidentAgentConfig,
  TaskContext,
  TaskHandler,
  TaskHandlerResult,
  TaskMessage,
} from './agent/types'
// ── Audit ──
export { createAuditLogger } from './audit/logger'
export type { AuditEntry, AuditLogger, AuditLoggerConfig } from './audit/types'
export type { A2AClient } from './client/a2a-client'
// ── A2A Client ──
export { createA2AClient } from './client/a2a-client'
export { clearAgentCardCache, fetchAgentCard } from './client/discovery'
export type { A2AClientConfig, AgentEndpoint, SendTaskParams, TaskResult } from './client/types'
export { createDisclosureContext, resolveEffectiveClearance } from './governance/disclosure-context'
export type { GovernanceFilter } from './governance/filter'
export { createGovernanceFilter } from './governance/filter'
// ── Governance ──
export { definePolicy } from './governance/policy'
export type {
  AudienceMember,
  ClearanceLevel,
  DisclosureContext,
  GovernancePolicy,
  ResourcePolicy,
  RoleDefinition,
} from './governance/types'
