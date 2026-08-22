import { useEffect } from 'react'

export function useDocumentTitle(title: string) {
  useEffect(() => {
    const prev = document.title
    document.title = title.includes('NuwelTash') ? title : `${title} · NuwelTash`
    return () => {
      document.title = prev
    }
  }, [title])
}
