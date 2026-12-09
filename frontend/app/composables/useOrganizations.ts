import type { Organization, OrganizationType } from '~~/shared/types/organization'

export function useOrganizations(
  slug: MaybeRefOrGetter<string>,
  type: OrganizationType,
) {
  const key = computed(() =>
    `organization:${toValue(type)}:${toValue(slug)}`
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

export function useOrganizationsByType(type: OrganizationType) {
  const key = computed(() => `organizations:${toValue(type)}`)

  return useFetch<Organization[]>(
    () => `/api/organizations/${toValue(type)}`,
    {
      key,
      timeout: 5_000,
      dedupe: 'defer',
    }
  )
}
