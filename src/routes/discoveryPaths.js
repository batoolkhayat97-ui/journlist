import { createContext, useContext } from 'react'

export const visitorPrefix = '/visitor'
export const DiscoveryPrefixContext = createContext('')

export const explorePath = '/explore'
export const journalistRoute = '/journalists/:id'
export const journalistPath = (id) => '/journalists/' + encodeURIComponent(id)

export function useDiscoveryPrefix() {
  return useContext(DiscoveryPrefixContext)
}
