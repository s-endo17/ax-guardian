import type { ClearanceLevel, DisclosureContext } from '../governance/types'

export interface AuditEntry {
  timestamp: string
  agentName: string
  taskId: string
  channel: string
  requestedBy: string
  effectiveClearance: ClearanceLevel
  disclosureContext: DisclosureContext
  resourcesAccessed: string[]
  resourcesFiltered: string[]
  responseStatus: 'success' | 'error' | 'filtered'
}

export interface AuditLogger {
  log(entry: AuditEntry): void
}

export interface AuditLoggerConfig {
  /** Custom handler for audit entries. Defaults to console.log */
  onEntry?: (entry: AuditEntry) => void
}
