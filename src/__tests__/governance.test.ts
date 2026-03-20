import { describe, expect, it } from 'vitest'
import type { AudienceMember } from '../index'
import {
  createDisclosureContext,
  createGovernanceFilter,
  definePolicy,
  resolveEffectiveClearance,
} from '../index'

const testPolicy = definePolicy({
  resources: {
    sales_data: { access: 'medium', disclosure: 'medium' },
    customer_details: { access: 'high', disclosure: 'high' },
    aggregate_numbers: { access: 'low', disclosure: 'low' },
  },
  roles: {
    manager: { clearance: 'high' },
    employee: { clearance: 'medium' },
    external: { clearance: 'low' },
  },
})

describe('definePolicy', () => {
  it('creates a policy with resources and roles', () => {
    expect(testPolicy.resources.sales_data).toEqual({ access: 'medium', disclosure: 'medium' })
    expect(testPolicy.roles.manager).toEqual({ clearance: 'high' })
  })

  it('returns a new object (no mutation risk)', () => {
    const input = {
      resources: { a: { access: 'low' as const, disclosure: 'low' as const } },
      roles: { r: { clearance: 'low' as const } },
    }
    const policy = definePolicy(input)
    input.resources.a = { access: 'high', disclosure: 'high' }
    expect(policy.resources.a).toEqual({ access: 'low', disclosure: 'low' })
  })
})

describe('resolveEffectiveClearance', () => {
  it('returns low for empty audience', () => {
    expect(resolveEffectiveClearance([])).toBe('low')
  })

  it('returns the single member clearance', () => {
    const audience: AudienceMember[] = [{ userId: 'u1', role: 'manager', clearance: 'high' }]
    expect(resolveEffectiveClearance(audience)).toBe('high')
  })

  it('returns the lowest clearance among members', () => {
    const audience: AudienceMember[] = [
      { userId: 'u1', role: 'manager', clearance: 'high' },
      { userId: 'u2', role: 'employee', clearance: 'medium' },
      { userId: 'u3', role: 'external', clearance: 'low' },
    ]
    expect(resolveEffectiveClearance(audience)).toBe('low')
  })

  it('returns medium when no low members present', () => {
    const audience: AudienceMember[] = [
      { userId: 'u1', role: 'manager', clearance: 'high' },
      { userId: 'u2', role: 'employee', clearance: 'medium' },
    ]
    expect(resolveEffectiveClearance(audience)).toBe('medium')
  })
})

describe('createDisclosureContext', () => {
  it('auto-resolves effective clearance', () => {
    const ctx = createDisclosureContext({
      channel: 'slack:#sales-team',
      audience: [
        { userId: 'u1', role: 'manager', clearance: 'high' },
        { userId: 'u2', role: 'external', clearance: 'low' },
      ],
    })
    expect(ctx.channel).toBe('slack:#sales-team')
    expect(ctx.effectiveClearance).toBe('low')
    expect(ctx.audience).toHaveLength(2)
  })
})

describe('createGovernanceFilter', () => {
  const filter = createGovernanceFilter(testPolicy)

  describe('canAccess', () => {
    it('allows high clearance to access high resources', () => {
      expect(filter.canAccess('customer_details', 'high')).toBe(true)
    })

    it('denies medium clearance from accessing high resources', () => {
      expect(filter.canAccess('customer_details', 'medium')).toBe(false)
    })

    it('allows medium clearance to access medium resources', () => {
      expect(filter.canAccess('sales_data', 'medium')).toBe(true)
    })

    it('allows high clearance to access low resources', () => {
      expect(filter.canAccess('aggregate_numbers', 'high')).toBe(true)
    })

    it('returns false for unknown resources', () => {
      expect(filter.canAccess('nonexistent', 'high')).toBe(false)
    })
  })

  describe('canDisclose', () => {
    it('allows disclosure when clearance meets requirement', () => {
      expect(filter.canDisclose('aggregate_numbers', 'low')).toBe(true)
      expect(filter.canDisclose('sales_data', 'medium')).toBe(true)
      expect(filter.canDisclose('customer_details', 'high')).toBe(true)
    })

    it('denies disclosure when clearance is insufficient', () => {
      expect(filter.canDisclose('customer_details', 'medium')).toBe(false)
      expect(filter.canDisclose('sales_data', 'low')).toBe(false)
    })
  })

  describe('filterDisclosable', () => {
    it('filters to only disclosable resources', () => {
      const all = ['sales_data', 'customer_details', 'aggregate_numbers']
      expect(filter.filterDisclosable(all, 'low')).toEqual(['aggregate_numbers'])
      expect(filter.filterDisclosable(all, 'medium')).toEqual(['sales_data', 'aggregate_numbers'])
      expect(filter.filterDisclosable(all, 'high')).toEqual(all)
    })
  })
})
