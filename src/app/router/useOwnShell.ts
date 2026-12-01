import { useMatches } from '@tanstack/react-router'

/** True when any route in the current match renders its own shell. */
export function useOwnShell(): boolean {
  return useMatches({ select: (matches) => matches.some((m) => m.staticData?.ownShell === true) })
}
