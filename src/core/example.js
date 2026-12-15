// The raw module is also the source of the runnable examples. Only the optional
// trace callbacks and their one empty guard are removed for display.
export function example(source, id) {
  const signature = 'function ' + id + 'Sort'
  const body = source.split('export ' + signature)[1].split('export function')[0]
  return (signature + body)
    .replace(', record)', ')')
    .replace(/^[ \t]*record\?\.\([\s\S]*?\);?[ \t]*\r?\n/gm, '')
    .replace(/\s*if \(lo === hi\) \{\s*\}/, '')
    .trim()
}
