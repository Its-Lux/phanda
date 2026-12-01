import type { IconType } from 'react-icons'
import {
  FaBoxOpen,
  FaCalendarAlt,
  FaChartBar,
  FaCog,
  FaCoins,
  FaHistory,
  FaHome,
  FaMapMarkedAlt,
  FaPercent,
  FaReceipt,
  FaTruck,
  FaUserFriends,
  FaUsers,
} from 'react-icons/fa'

import { hasRole, type StoreRole } from '@/features/stores'

/** A page inside /manage/$storeSlug. `segment` is the path after the slug. */
export interface ManageNavItem {
  id: string
  label: string
  icon: IconType
  /** '' is the dashboard. Undefined means the page isn't built yet. */
  segment?: string
  /** The lowest role that can open the page; lower roles never see it. */
  minRole: StoreRole
  /** One of the four mobile bottom tabs; everything else goes under More. */
  mobileTab?: boolean
}

export interface ManageNavGroup {
  label: string
  items: ManageNavItem[]
}

/**
 * The staff menu, grouped by job as in the design. Role rules are an
 * assumption until each page is built: finance, reports and store
 * administration need admin; discounts need member; the rest is open to
 * every role, including viewers.
 */
export const MANAGE_NAV: ManageNavGroup[] = [
  {
    label: 'Overview',
    items: [
      {
        id: 'dashboard',
        label: 'Dashboard',
        icon: FaHome,
        segment: '',
        minRole: 'viewer',
        mobileTab: true,
      },
    ],
  },
  {
    label: 'Sell',
    items: [
      {
        id: 'orders',
        label: 'Orders',
        icon: FaReceipt,
        segment: 'orders',
        minRole: 'viewer',
        mobileTab: true,
      },
      {
        id: 'bookings',
        label: 'Bookings',
        icon: FaCalendarAlt,
        minRole: 'viewer',
        mobileTab: true,
      },
      { id: 'customers', label: 'Customers', icon: FaUsers, minRole: 'viewer' },
    ],
  },
  {
    label: 'Fulfil',
    items: [
      {
        id: 'shipments',
        label: 'Shipments',
        icon: FaTruck,
        segment: 'shipments',
        minRole: 'viewer',
      },
      { id: 'delivery-areas', label: 'Delivery areas', icon: FaMapMarkedAlt, minRole: 'viewer' },
    ],
  },
  {
    label: 'Catalogue',
    items: [
      {
        id: 'catalogue',
        label: 'Products & services',
        icon: FaBoxOpen,
        segment: 'catalogue',
        minRole: 'viewer',
        mobileTab: true,
      },
    ],
  },
  {
    label: 'Money',
    items: [
      { id: 'finance', label: 'Finance', icon: FaCoins, segment: 'finance', minRole: 'admin' },
      { id: 'discounts', label: 'Discounts', icon: FaPercent, minRole: 'member' },
      { id: 'reports', label: 'Reports', icon: FaChartBar, segment: 'reports', minRole: 'admin' },
    ],
  },
  {
    label: 'Store',
    items: [
      { id: 'team', label: 'Team', icon: FaUserFriends, minRole: 'admin' },
      { id: 'settings', label: 'Settings', icon: FaCog, minRole: 'admin' },
      { id: 'audit-log', label: 'Audit log', icon: FaHistory, minRole: 'admin' },
    ],
  },
]

/** The menu for a role: hidden items are removed, and so are empty groups. */
export function navForRole(role: StoreRole): ManageNavGroup[] {
  return MANAGE_NAV.map((group) => ({
    ...group,
    items: group.items.filter((item) => hasRole(role, item.minRole)),
  })).filter((group) => group.items.length > 0)
}

/** The full URL of a built page, or undefined if it isn't built yet. */
export function itemHref(item: ManageNavItem, storeSlug: string): string | undefined {
  if (item.segment === undefined) return undefined
  const base = `/manage/${encodeURIComponent(storeSlug)}`
  return item.segment === '' ? base : `${base}/${item.segment}`
}

/** The item whose page is open, matching the longest path first. */
export function activeItem(
  groups: ManageNavGroup[],
  pathname: string,
  storeSlug: string,
): ManageNavItem | undefined {
  const path = pathname.replace(/\/+$/, '')
  let best: { item: ManageNavItem; length: number } | undefined
  for (const item of groups.flatMap((group) => group.items)) {
    const href = itemHref(item, storeSlug)
    if (!href) continue
    const matches =
      item.segment === '' ? path === href : path === href || path.startsWith(`${href}/`)
    if (matches && (!best || href.length > best.length)) best = { item, length: href.length }
  }
  return best?.item
}
