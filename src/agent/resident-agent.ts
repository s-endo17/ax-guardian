import type { ResidentAgent, ResidentAgentConfig } from './types'

/**
 * Create a resident agent that serves as a specialized guardian
 * for a target system, with A2A protocol support and governance filtering.
 *
 * @example
 * ```ts
 * import { createResidentAgent, definePolicy } from 'ax-guardian'
 *
 * const agent = createResidentAgent({
 *   name: 'db-agent',
 *   description: 'Database specialist',
 *   system: 'postgresql',
 *   policy: definePolicy({ ... }),
 *   skills: ['query', 'schema-inspection'],
 *   handler: async (message, context) => {
 *     return { text: 'result' }
 *   },
 * })
 *
 * await agent.listen({ port: 3100 })
 * ```
 */
export function createResidentAgent(config: ResidentAgentConfig): ResidentAgent {
  // TODO: implement A2A server, governance middleware, Agent Card serving
  return {
    name: config.name,
    async listen(_options) {
      throw new Error('Not yet implemented — A2A server integration pending')
    },
    async close() {
      // no-op until server is implemented
    },
  }
}
