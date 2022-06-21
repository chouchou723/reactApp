import React, { useEffect, useState } from 'react';
import { getFetch } from '@utils'

const useFetchHooks = (url, init = {}) => {
  const [res, setRes] = useState(init)

  useEffect(() => {
    const getApi = async () => {
      const res = await getFetch(url);
      console.log(res)
      setRes(res)
    }
    getApi()
  }, [url])

  return {}
}

export default useFetchHooks