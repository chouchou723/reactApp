import React, { useEffect, useState } from 'react';
import { fetchApi } from '@utils'

const useFetchHooks = (url, init = {}, condition = '') => {
  const [res, setRes] = useState(init)
  useEffect(() => {
    const getApi = async () => {
      const res = await fetchApi({ url });
      console.log(res)
      setRes(res)
    }
    url && getApi()
  }, [url, condition])

  return res
}

export default useFetchHooks