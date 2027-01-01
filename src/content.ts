import { useEffect, useState } from 'react'
import { defaults, type SiteContent } from '../shared/content'
export function useContent() {
  const [content, setContent] = useState<SiteContent>(defaults)
  useEffect(() => {
    const project = import.meta.env.VITE_SANITY_PROJECT_ID?.trim()
    const dataset = import.meta.env.VITE_SANITY_DATASET?.trim() || 'production'
    if (!project || !/^[a-z0-9-]+$/.test(project) || !/^[a-z0-9_-]+$/.test(dataset)) return
    const controller = new AbortController()
    const url = 'https://' + project + '.apicdn.sanity.io/v2026-01-01/data/query/' + dataset + '?query=' + encodeURIComponent('*[_type=="kokkaSite" && _id=="kokkaSite"][0]')
    fetch(url, {signal:controller.signal}).then(r => { if (!r.ok) throw Error('CMS unavailable'); return r.json() }).then(({result}) => {
      if (!result || typeof result !== 'object') return
      const safe = {...defaults}
      for (const k of Object.keys(defaults) as (keyof SiteContent)[]) if (typeof result[k] === 'string' && result[k].trim()) safe[k] = result[k].trim()
      setContent(safe)
    }).catch(() => {})
    return () => controller.abort()
  }, [])
  return content
}
