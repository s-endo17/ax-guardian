import type { AuditLogger, AuditLoggerConfig } from './types'

/**
 * Create an audit logger for recording governance decisions.
 * By default, logs to console. Pass a custom `onEntry` handler
 * to integrate with your own logging infrastructure.
 */
export function createAuditLogger(config: AuditLoggerConfig = {}): AuditLogger {
  const handler =
    config.onEntry ?? ((entry) => console.log('[ax-guardian:audit]', JSON.stringify(entry)))

  return {
    log(entry) {
      handler(entry)
    },
  }
}
