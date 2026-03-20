import type { GovernancePolicy, ResourcePolicy, RoleDefinition } from './types'

export interface DefinePolicyInput {
  resources: Record<string, ResourcePolicy>
  roles: Record<string, RoleDefinition>
}

/**
 * Define a governance policy that controls resource access and disclosure.
 *
 * @example
 * ```ts
 * const policy = definePolicy({
 *   resources: {
 *     'sales_data':       { access: 'medium', disclosure: 'medium' },
 *     'customer_details': { access: 'high',   disclosure: 'high' },
 *   },
 *   roles: {
 *     'manager':  { clearance: 'high' },
 *     'employee': { clearance: 'medium' },
 *   },
 * })
 * ```
 */
export function definePolicy(input: DefinePolicyInput): GovernancePolicy {
  return {
    resources: { ...input.resources },
    roles: { ...input.roles },
  }
}
