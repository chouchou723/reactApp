import React, { useEffect, useState } from 'react';
import { getFetch } from '@utils'

const useFetchHooks = (url, init = {}) => {
  const [res, setRes] = useState(init)

  useEffect(() => {
    const getApi = async () => {
      const res = await getFetch(url)
      setRes(res)
    }
    getApi()
  }, [url])

  return res
}

export default useFetchHooks