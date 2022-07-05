import React, { useState } from 'react';
import { Text, Button, Header } from 'react-native-elements';
import {
  TextInput,
  View,
  Alert,
  Modal, Image,
  ScrollView, StyleSheet
} from 'react-native';
import { ConfirmUtil, fetchApi, TopMessageUtil, WarnningsColors, WarnningsKeyToValue } from '@utils'
import { getHeightDp, getWidthDp, getFontDp } from '@size';
import { colors } from '@config'
import { DetailRenderItem } from '@components/RenderItems';
import Icon from 'react-native-vector-icons/Ionicons';
import logo from '../../../images/logo.png'
import DeviceInfo from 'react-native-device-info';
import { WaterMarkViewCom } from '@components'

const appVersion = DeviceInfo.getVersion();

export default () => {
  const data = [{ name: '程序版本', value: appVersion }, { name: '开发团队', value: '智安维(上海)数据系统有限公司' }]

  return (
    <WaterMarkViewCom>
      <View
        style={styles.outContainer}>
        <View style={styles.container}>
          <Image
            source={logo}
            style={styles.img}
          />
          {data.map(({ name, value }, index) =>
            <View
              key={'zzdabl' + index}>
              <Text
                style={styles.leftText}>
                {name}
              </Text>
              <Text style={styles.rightText}>{value}</Text>
            </View>
          )}
        </View>

      </View>
    </WaterMarkViewCom>
  )
}
const styles = StyleSheet.create({
  outContainer: {
    flex: 1,
    backgroundColor: colors.bg1,
    paddingLeft: getWidthDp(40),
    paddingRight: getWidthDp(40),
  },
  container: {
    backgroundColor: colors.white,
    marginTop: getHeightDp(30),
    borderRadius: 10,
    paddingLeft: getWidthDp(40),
    paddingRight: getWidthDp(40),
    paddingBottom: getHeightDp(40),

  },
  img: {
    width: getWidthDp(200),
    height: getWidthDp(200),
    alignSelf: 'center',
    marginTop: getWidthDp(50),
    marginBottom: getWidthDp(50),
  },

  leftText: {
    color: colors.grey500,
    fontSize: getFontDp(30)
  },
  rightText: {
    color: colors.grey3,
    marginTop: getHeightDp(5),
  }
})