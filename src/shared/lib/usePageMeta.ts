import { useEffect } from 'react'

const SITE_NAME = 'Good Heart'

const setMeta = (selector: string, attribute: 'name' | 'property', key: string, content: string) => {
  let element = document.head.querySelector<HTMLMetaElement>(selector)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

/** Sets the document title and description for the current page. */
export const usePageMeta = (title: string, description: string) => {
  useEffect(() => {
    const fullTitle = title.startsWith(SITE_NAME) ? title : `${title} · ${SITE_NAME}`
    document.title = fullTitle
    setMeta('meta[name="description"]', 'name', 'description', description)
    setMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle)
    setMeta('meta[property="og:description"]', 'property', 'og:description', description)
  }, [title, description])
}
