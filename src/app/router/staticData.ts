/**
 * Per-route flags read by the app shell. Set them on a route with
 * `staticData: { ... }`; TypeScript checks the names and types.
 */
declare module '@tanstack/react-router' {
  interface StaticDataRouteOption {
    /**
     * The page fills the window under the floating navbar: no top padding,
     * no footer, no page scroll. Used by full-screen map pages.
     */
    fullBleed?: boolean
    /**
     * The route brings its own shell (for example the staff area), so the
     * public navbar and footer are not rendered around it.
     */
    ownShell?: boolean
  }
}

export {}
