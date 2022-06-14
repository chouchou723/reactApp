import React, { useEffect, useState } from 'react';
import { Button, TextInput, View, Image, StyleSheet, TouchableHighlight, Alert, Modal, ScrollView } from 'react-native';
import { getFetch, getFetchByUrl } from '../../../../../utils'
import { Text } from 'react-native-elements';
import ZcGj from '../../../../pages/zcgj'
import { getHeightDp, getWidthDp } from '../../../../../size';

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

  console.log('info++++', info)
  return (
    <ZcGj info={info} navigation={navigation} />
  )
}

const styles = StyleSheet.create({
  container: {
    // flex: 1
  },
  title: {
    color: '#969696',
    margin: getHeightDp(5)
  },
  row: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    padding: getWidthDp(5),
    backgroundColor: 'white'
  },
  row1: {
    //  flex: 1,
    borderBottomWidth: 2,
    borderBottomColor: '#F0F8FF'
  },
  row2: {
    // flex: 1,
    borderBottomWidth: 2,
    borderBottomColor: '#F0F8FF'
  },
  row3: {
    // flex: 1,
    borderBottomWidth: 2,
    borderBottomColor: '#F0F8FF'
  },
  style_image: {
    height: getWidthDp(50),
    width: getWidthDp(50),
    // alignSelf: 'center',
    margin: getHeightDp(5)
  },
})