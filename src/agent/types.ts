import type { DisclosureContext, GovernancePolicy } from '../governance/types'

export interface TaskContext {
  /** Disclosure context for this request */
  disclosureContext: DisclosureContext
  /** Raw task ID from A2A protocol */
  taskId: string
}

export interface TaskMessage {
  /** The text content of the message */
  text: string
  /** Any additional structured data */
  data?: Record<string, unknown>
}

/**
 * Handler function for processing incoming tasks.
 * The return value will be automatically filtered by the governance middleware.
 */
export type TaskHandler = (message: TaskMessage, context: TaskContext) => Promise<TaskHandlerResult>

export interface TaskHandlerResult {
  text: string
  data?: Record<string, unknown>
  /** Resource names touched by this response (used for governance filtering) */
  resourcesUsed?: string[]
}

export interface ResidentAgentConfig {
  /** Unique name for this agent */
  name: string
  /** Human-readable description */
  description: string
  /** Target system type (e.g. 'postgresql', 'freee', 'kintone') */
  system: string
  /** Governance policy to apply */
  policy: GovernancePolicy
  /** Skills this agent advertises in its Agent Card */
  skills: string[]
  /** Handler for incoming tasks */
  handler: TaskHandler
}

export interface ResidentAgent {
  /** Agent name */
  readonly name: string
  /** Start listening on the given port */
  listen(options: { port: number; hostname?: string }): Promise<void>
  /** Stop the agent server */
  close(): Promise<void>
}
