// Also accepts the spelling "launcing", so a mistyped link still works
const REHEARSAL_PATH = /^\/launch?ing=([\d:]+s?)\/?$/

// The end time in a rehearsal link ("20s", "21:00"), or '' for any other path.
// The host redirects "=" to "%3D", so the path has to be decoded first.
export function rehearsalValue(pathname) {
  try {
    return decodeURIComponent(pathname).match(REHEARSAL_PATH)?.[1] || ''
  } catch {
    return ''
  }
}
