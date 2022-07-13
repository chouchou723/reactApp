import React, { useEffect, useState } from 'react';
import { fetchApi } from '@utils'

const useFetchHooks = (url, init = {}) => {
  const [res, setRes] = useState(init)
  console.log(url, 'rulurlurl')
  useEffect(() => {
    const getApi = async () => {
      const res = await fetchApi({ url });
      console.log(res)
      setRes(res)
    }
    url && getApi()
  }, [url])

  return res
}

export default useFetchHooks