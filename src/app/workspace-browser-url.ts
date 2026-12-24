// Only the GitHub Pages build uses fragment routes. Snapshots and the router
// always retain the same internal "/path?query" representation.
const pagesRoot = '/mingyu/';
const useHash = (import.meta as ImportMeta & { env?: { BASE_URL?: string } }).env?.BASE_URL === pagesRoot;

export function workspaceBrowserUrl(path: string): string {
  if (!useHash) return path;
  return path === '/' ? pagesRoot : `${pagesRoot}#${path}`;
}

export function readWorkspaceLocation(location?: Pick<Location, 'pathname' | 'search' | 'hash'>) {
  if (useHash) {
    const hash = location?.hash ?? '';
    const path = hash.startsWith('#/') ? hash.slice(1) : '/';
    const split = path.indexOf('?');
    return {
      path,
      pathname: split === -1 ? path : path.slice(0, split),
      search: split === -1 ? '' : path.slice(split),
    };
  }
  const { pathname = '/', search = '' } = location ?? {};
  return { path: pathname + search, pathname, search };
}
