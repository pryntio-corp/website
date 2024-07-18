'use client'

import { useEffect, useState } from "react"

export function useFetch(route: string, init?:RequestInit) {

  const [result, setResult] = useState<unknown|null>(null)

  async function fetchUrl() {
    await fetch(`http://187.87.138.73:3000${route}`, init)
      .then(response => response.json())
      .then(response => {
        setResult(response)
      })
      .catch(err => {
        setResult(err)
      })
  }

  useEffect(() => {
    fetchUrl()
  },[route])

  return {result};
}