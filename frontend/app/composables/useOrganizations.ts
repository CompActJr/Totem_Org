import type { Organization, OrganizationType } from '~~/shared/types/organization'

/**
 * @author Jonas
 * @param slug 
 * @param type 
 * @returns 
 */
export function useOrganizations(slug: MaybeRefOrGetter<string>, type: OrganizationType) {

  const key = computed(
    () => `organization:${toValue(type)}:${toValue(slug)}`
  )
                                                                                                                
  return useFetch<Organization>(
    () => `/api/organizations/${toValue(type)}/${encodeURIComponent(toValue(slug))}`,
    {
      key,            
      timeout: 5_000,
      dedupe: 'defer',
    }
  )
}
