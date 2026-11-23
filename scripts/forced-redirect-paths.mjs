/** @param {string} redirects */
export function getForcedRedirectPaths(redirects) {
  const paths = new Set();
  for (const line of redirects.split(/\r?\n/)) {
    const [source, , status] = line.trim().split(/\s+/);
    if (/^\/(?!\/)[^*:?]*$/.test(source) && /^30[12378]!$/.test(status ?? '')) {
      paths.add(source);
    }
  }
  return paths;
}
