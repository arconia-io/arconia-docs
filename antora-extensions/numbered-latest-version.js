'use strict'

/**
 * Publishes the latest version of each component under its version number too,
 * next to the latest version segment (for example, both /arconia/latest/ and /arconia/0.35.0/).
 *
 * Applications link to the documentation of the version they use. Antora can redirect
 * the version number to the latest segment, but only with a redirect facility that
 * runs on the web server, which GitHub Pages doesn't offer. The copies keep the
 * canonical URL of the latest segment, so search engines index only one of them.
 */
module.exports.register = function () {
  this.on('beforePublish', ({ contentCatalog, siteCatalog }) => {
    for (const component of contentCatalog.getComponents()) {
      const { version, activeVersionSegment } = component.latest
      if (!activeVersionSegment || activeVersionSegment === version) continue
      const latestPrefix = `${component.name}/${activeVersionSegment}/`
      const numberedPrefix = `${component.name}/${version}/`
      for (const file of contentCatalog.getFiles()) {
        const outPath = file.out?.path
        if (!outPath?.startsWith(latestPrefix)) continue
        siteCatalog.addFile({
          contents: file.contents,
          stat: file.stat,
          out: { path: numberedPrefix + outPath.slice(latestPrefix.length) },
        })
      }
    }
  })
}
