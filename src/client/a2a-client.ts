import type { AgentCard } from '../agent/agent-card'
import { fetchAgentCard } from './discovery'
import type { A2AClientConfig, SendTaskParams, TaskResult } from './types'

export interface A2AClient {
  /** Get the Agent Card for a named agent */
  getAgentCard(agentName: string): Promise<AgentCard>

  /** Send a task to a named agent and get the result */
  sendTask(agentName: string, params: SendTaskParams): Promise<TaskResult>

  /** List all configured agent names */
  listAgents(): string[]
}

/**
 * Create an A2A client that can communicate with resident agents.
 *
 * @example
 * ```ts
 * import { createA2AClient } from 'ax-guardian'
 *
 * const client = createA2AClient({
 *   agents: {
 *     'db-agent': { url: 'http://localhost:3100' },
 *   },
 * })
 *
 * const result = await client.sendTask('db-agent', {
 *   message: 'Show me last month sales',
 *   disclosureContext: { ... },
 * })
 * ```
 */
export function createA2AClient(config: A2AClientConfig): A2AClient {
  function getEndpoint(agentName: string) {
    const endpoint = config.agents[agentName]
    if (!endpoint) {
      throw new Error(
        `Unknown agent: "${agentName}". Available: ${Object.keys(config.agents).join(', ')}`,
      )
    }
    return endpoint
  }

  return {
    async getAgentCard(agentName) {
      const endpoint = getEndpoint(agentName)
      return fetchAgentCard(endpoint.url)
    },

    async sendTask(agentName, params) {
      const endpoint = getEndpoint(agentName)
      // TODO: implement A2A JSON-RPC task/send call with disclosure context
      void endpoint
      void params
      throw new Error('Not yet implemented — A2A protocol integration pending')
    },

    listAgents() {
      return Object.keys(config.agents)
    },
  }
}
