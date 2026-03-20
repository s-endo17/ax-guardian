import { describe, expect, it } from 'vitest'
import { createA2AClient } from '../index'

describe('createA2AClient', () => {
  const client = createA2AClient({
    agents: {
      'db-agent': { url: 'http://localhost:3100' },
      'freee-agent': { url: 'http://localhost:3101' },
    },
  })

  describe('listAgents', () => {
    it('returns configured agent names', () => {
      expect(client.listAgents()).toEqual(['db-agent', 'freee-agent'])
    })
  })

  describe('getAgentCard', () => {
    it('throws for unknown agent', async () => {
      await expect(client.getAgentCard('unknown')).rejects.toThrow('Unknown agent: "unknown"')
    })
  })

  describe('sendTask', () => {
    it('throws for unknown agent', async () => {
      await expect(client.sendTask('unknown', { message: 'test' })).rejects.toThrow(
        'Unknown agent: "unknown"',
      )
    })
  })
})
