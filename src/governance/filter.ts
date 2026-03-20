import type { ClearanceLevel, GovernancePolicy } from './types'
import { CLEARANCE_ORDER } from './types'

export interface GovernanceFilter {
  /**
   * Check if a resource can be disclosed at the given clearance level.
   * @returns true if the resource can be disclosed
   */
  canDisclose(resourceName: string, clearance: ClearanceLevel): boolean

  /**
   * Check if a resource can be accessed at the given clearance level.
   * @returns true if the resource can be accessed
   */
  canAccess(resourceName: string, clearance: ClearanceLevel): boolean

  /**
   * Filter a set of resource names, returning only those that can be disclosed.
   */
  filterDisclosable(resourceNames: string[], clearance: ClearanceLevel): string[]
}

/**
 * Create a governance filter from a policy.
 * Used to check access/disclosure permissions at runtime.
 */
export function createGovernanceFilter(policy: GovernancePolicy): GovernanceFilter {
  return {
    canDisclose(resourceName, clearance) {
      const resource = policy.resources[resourceName]
      if (!resource) return false
      return CLEARANCE_ORDER[clearance] >= CLEARANCE_ORDER[resource.disclosure]
    },

    canAccess(resourceName, clearance) {
      const resource = policy.resources[resourceName]
      if (!resource) return false
      return CLEARANCE_ORDER[clearance] >= CLEARANCE_ORDER[resource.access]
    },

    filterDisclosable(resourceNames, clearance) {
      return resourceNames.filter((name) => this.canDisclose(name, clearance))
    },
  }
}
