import React, { useEffect, useState } from 'react';
import { fetchApi } from '@utils'
import ZcGj from '@/pages/zcgj'
import { View } from 'react-native';

export default (props) => {

  const guid = props.route.params.guid
  const code = props.route.params.code  // 序列号

  const { navigation } = props
  const [info, setInfo] = useState({})

  const getApi = async (label, value) => {
    const res = await fetchApi({ url: `/assetManagement/queryAssetsByCondition?${[label]}=${value}` })
    setInfo(res.data[0])
  }
  const getUrl = async (url) => {
    const res = await fetchApi({ url })
    setInfo(res.data[0])
  }

  useEffect(() => {
    if (guid) {
      getApi('guid', guid)
    }
    if (code) {
      getUrl(code)
    }
  }, [guid, code])

  return (
    <ZcGj info={info} navigation={navigation} />
  )
}