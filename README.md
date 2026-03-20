# ax-guardian

Governance + Resident Agents for the [A2A protocol](https://a2a-protocol.org/).

ax-guardian provides two capabilities:

1. **Governance** — Define who can access and disclose what, based on audience-aware clearance levels
2. **Resident Agents** — Build specialized A2A agents that guard your systems (databases, SaaS, etc.) with built-in governance

## Install

```bash
pnpm add ax-guardian
```

## Quick Start

### Define a Governance Policy

```typescript
import { definePolicy, createGovernanceFilter } from 'ax-guardian'

const policy = definePolicy({
  resources: {
    sales_data:       { access: 'medium', disclosure: 'medium' },
    customer_details: { access: 'high',   disclosure: 'high' },
    aggregate_numbers:{ access: 'low',    disclosure: 'low' },
  },
  roles: {
    manager:  { clearance: 'high' },
    employee: { clearance: 'medium' },
    external: { clearance: 'low' },
  },
})

const filter = createGovernanceFilter(policy)

filter.canDisclose('sales_data', 'medium')     // true
filter.canDisclose('customer_details', 'medium') // false
filter.filterDisclosable(
  ['sales_data', 'customer_details', 'aggregate_numbers'],
  'low'
) // ['aggregate_numbers']
```

### Disclosure Context

When a message is sent in a shared channel (e.g. Slack), multiple people with different clearance levels will see the response. ax-guardian automatically resolves the effective clearance to the lowest level among all audience members.

```typescript
import { createDisclosureContext } from 'ax-guardian'

const ctx = createDisclosureContext({
  channel: 'slack:#sales-team',
  audience: [
    { userId: 'U001', role: 'manager',  clearance: 'high' },
    { userId: 'U002', role: 'employee', clearance: 'medium' },
    { userId: 'U003', role: 'external', clearance: 'low' },
  ],
})

ctx.effectiveClearance // 'low'
```

### Build a Resident Agent

```typescript
import { createResidentAgent, definePolicy } from 'ax-guardian'

const agent = createResidentAgent({
  name: 'db-agent',
  description: 'Database specialist agent',
  system: 'postgresql',
  policy: definePolicy({ /* ... */ }),
  skills: ['query', 'schema-inspection'],
  handler: async (message, context) => {
    // context.disclosureContext is automatically provided
    const result = await queryDB(message.text)
    return { text: result, resourcesUsed: ['sales_data'] }
  },
})

await agent.listen({ port: 3100 })
```

### Connect via A2A Client

```typescript
import { createA2AClient } from 'ax-guardian'

const client = createA2AClient({
  agents: {
    'db-agent': { url: 'http://localhost:3100' },
  },
})

const card = await client.getAgentCard('db-agent')
const result = await client.sendTask('db-agent', {
  message: 'Show me last month sales',
  disclosureContext: ctx,
})
```

## Architecture

```
Your AI Brain (e.g. Claude)
  │ calls ax-guardian A2A client
  ↓
A2A protocol (HTTP) + disclosure context
  ↓
Resident Agent (built with ax-guardian)
  │ governance policy applied → filtered response
  ↓
Target System (DB, SaaS, etc.)
```

## API Reference

### Governance

| Export | Description |
|--------|-------------|
| `definePolicy(input)` | Define access and disclosure rules for resources and roles |
| `createGovernanceFilter(policy)` | Create a filter to check access/disclosure at runtime |
| `createDisclosureContext(params)` | Build a disclosure context with auto-resolved effective clearance |
| `resolveEffectiveClearance(audience)` | Get the lowest clearance level from an audience list |

### Resident Agent

| Export | Description |
|--------|-------------|
| `createResidentAgent(config)` | Build an A2A-compliant resident agent with governance |
| `generateAgentCard(config, baseUrl)` | Generate an A2A Agent Card |

### A2A Client

| Export | Description |
|--------|-------------|
| `createA2AClient(config)` | Create a client to communicate with resident agents |
| `fetchAgentCard(baseUrl)` | Fetch an Agent Card from `/.well-known/agent.json` |

### Audit

| Export | Description |
|--------|-------------|
| `createAuditLogger(config?)` | Create a logger for governance decision records |

## License

MIT
