import type { ResidentAgentConfig } from './types'

/**
 * A2A Agent Card — the "business card" that describes an agent's capabilities.
 * Served at `/.well-known/agent.json` per A2A protocol spec.
 */
export interface AgentCard {
  name: string
  description: string
  url: string
  version: string
  capabilities: {
    streaming: boolean
    pushNotifications: boolean
  }
  skills: Array<{
    id: string
    name: string
    description: string
  }>
  defaultInputModes: string[]
  defaultOutputModes: string[]
}

/**
 * Generate an A2A Agent Card from a resident agent config.
 */
export function generateAgentCard(config: ResidentAgentConfig, baseUrl: string): AgentCard {
  return {
    name: config.name,
    description: config.description,
    url: baseUrl,
    version: '1.0.0',
    capabilities: {
      streaming: false,
      pushNotifications: false,
    },
    skills: config.skills.map((skill) => ({
      id: skill,
      name: skill,
      description: `${config.system}: ${skill}`,
    })),
    defaultInputModes: ['text/plain'],
    defaultOutputModes: ['text/plain'],
  }
}
