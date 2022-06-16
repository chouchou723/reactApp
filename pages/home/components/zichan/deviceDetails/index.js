import React, { useEffect, useState } from 'react';
import { getFetch, getFetchByUrl } from '../../../../../utils'
import ZcGj from '../../../../pages/zcgj'

export default (props) => {
  const guid = props.route.params.guid
  const code = props.route.params.code  // 序列号

  const { navigation } = props
  const [info, setInfo] = useState({})

  const getApi = async (label, value) => {
    const res = await getFetch(`/assetManagement/queryAssetsByCondition?${[label]}=${value}`, navigation)
    setInfo(res.data[0])
  }
  const getUrl = async (url) => {
    const res = await getFetchByUrl(url, navigation)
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