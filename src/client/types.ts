import type { AgentCard } from '../agent/agent-card'
import type { DisclosureContext } from '../governance/types'

export interface AgentEndpoint {
  url: string
}

export interface A2AClientConfig {
  agents: Record<string, AgentEndpoint>
}

export interface SendTaskParams {
  message: string
  disclosureContext?: DisclosureContext
  data?: Record<string, unknown>
}

export interface TaskResult {
  text: string
  data?: Record<string, unknown>
  /** Resources that were accessed (for audit) */
  resourcesUsed?: string[]
}

export type { AgentCard }
