"use client"

import { useEffect, useState } from "react"

export default function ScrollProgressBar() {
  const [width, setWidth] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement
      if (scrollHeight - clientHeight === 0) {
        setWidth(0)
        return
      }
      const scrolled = (scrollTop / (scrollHeight - clientHeight)) * 100
      setWidth(scrolled)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="fixed top-0 left-0 right-0 h-1 z-50">
      <div
        className="h-full bg-primary transition-all duration-75 ease-out"
        style={{ width: `${width}%` }}
      />
    </div>
  )
}
