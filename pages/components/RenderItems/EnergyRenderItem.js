import React from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet
} from 'react-native';
import {
  Text,
  Card,
} from '@rneui/themed';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialIcons';
import { colors } from '@config';
import { getHeightDp, getFontDp, getWidthDp } from '@size';
import { navigate } from '../../../RootNavigation';

export default (renderProps, isDarkMode, index) => {

  const {
    manufacturer,
    deviceName,
    healthStatus,
    ip,
    serialNum,
    productName,
    joinDeviceType,
    guid,
    deviceType,
    totalRatedPower,
    currentPowerConsumption,
    avgTemp

  } = renderProps;
  // const netStatus = policyArray.length === 0 ? 'unknown' : monitState === 0 ? 'offline' : 'online';
  // const powerStatus = policyArray.length === 0 ? 'off' : powerState === 0 ? 'off' : 'on';
  // const monitorStat = policyArray.length === 0 ? 'out' : authenticationState === 1 ? 'out' : 'in'
//   const textColorList = {
//     'unknown': colors.grey3,
//     'offline': colors.critical,
//     'online': colors.ok,
//     'on': colors.ok,
//     'off': colors.grey3,
//     'out': colors.critical,
//     'in': colors.ok,
//   }
//   const textMap = {
//     'unknown': '未知',
//     'offline': '离线',
//     'online': '在线',
//     'off': '关闭',
//     'on': '开启',
//     'out': '已脱管',
//     'in': '监测中'
//   }
  return (
    <Card
      containerStyle={{
        borderRadius: 10, elevation: 5, borderWidth: 0,
        backgroundColor: isDarkMode ? colors.dkGreyBg : colors.pwhite,
        marginTop: index === 0 ? getHeightDp(10) : getHeightDp(25),
        paddingBottom:getHeightDp(15),
        paddingTop:getHeightDp(15),
      }}>
      <TouchableOpacity
        activeOpacity={0.6}
        onPress={() => navigate('energyDetails', { id: guid, deviceType: deviceType })}>
        <View
          style={{
            marginBottom: getHeightDp(10),
            flexDirection: 'row',
            justifyContent: 'space-between'
          }}>
          <Text numberOfLines={1} style={[styles.deviceNameText, { color: isDarkMode ? colors.pwhite : colors.grey200, }]}>
            {deviceName}
          </Text>
          {/* <MaterialCommunityIcons
            name={healthStatus === 'OK' ? "mood" : 'mood-bad'}
            size={getFontDp(40)}
            color={healthStatus === 'OK' ? colors.ok : colors.critical}
          /> */}
        </View>
        <Card.Divider style={styles.divider} />

        <View >
          {[
            { name: 'IP', value: ip || '暂无' },
            { name: '序列号', value: serialNum || '暂无' },
            { name: '设备类型', value: joinDeviceType || '暂无' },
            { name: '厂商', value: manufacturer || '暂无' },
            { name: '型号', value: productName || '暂无' },
          ].map(({ name, value }, index) =>
            <View key={index + 'jcrab'} style={styles.itemView}>
              <Text style={[styles.textColor, { color: isDarkMode ? colors.pwhite : colors.grey500, }]}>{name}:</Text>
              <Text style={[styles.labelColor, { color: isDarkMode ? colors.greyOutline : colors.grey3, }]}>{value}</Text>
            </View>
          )}
        </View>
        <Card.Divider style={styles.divider1} />
        <View style={styles.statusView}>
          {/* <View style={styles.statusPartView1}>
            <Text style={[styles.textColor, { color: isDarkMode ? colors.pwhite : colors.grey500, }]}>额定功耗:</Text>
            <Text style={[styles.textColor1, { color: colors.grey3 }]}>{totalRatedPower}</Text>
          </View> */}
          <View style={styles.statusPartView1}>
            <Text style={[styles.textColor, { color: isDarkMode ? colors.pwhite : colors.grey500, }]}>当前功耗:</Text>
            <Text style={[styles.textColor1, { color: colors.fengzhi }]}>{currentPowerConsumption ? currentPowerConsumption + 'W' : '-'}</Text>

          </View>
          <View style={styles.statusPartView}>
            <Text style={[styles.textColor, { color: isDarkMode ? colors.pwhite : colors.grey500, }]}>当前温度:</Text>
            <Text style={[styles.textColor1, { color: colors.inlet }]}>{avgTemp ? avgTemp + '°C' : '-'}</Text>
          </View>
        </View>
      </TouchableOpacity>
    </Card>

  );
}

const styles = StyleSheet.create({
  cardTitle: { borderRadius: 10, elevation: 5, borderWidth: 0, },
  deviceTypeTitle: {
    fontSize: getFontDp(24),
    borderWidth: 1,
    paddingLeft: getWidthDp(20),
    paddingRight: getWidthDp(20),
    paddingTop: getHeightDp(5),
    paddingBottom: getHeightDp(5),
    borderRadius: 5
  },
  divider: {
    borderBottomColor: colors.grey100
  },
  divider1: {
    borderBottomColor: colors.grey100,
    marginTop: getHeightDp(10)

  },
  title: {
    marginBottom: getHeightDp(20),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  itemView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: getHeightDp(10)
  },
  textColor: {
    // color: colors.grey500,
    // fontWeight:'bold',
    fontSize: getFontDp(30),
  },
  textColor1: {
    // color: colors.grey500,
    // fontWeight:'bold',
    fontSize: getFontDp(30),
    marginLeft: getWidthDp(5)
  },
  labelColor: {
    // color: colors.grey3,
    fontSize: getFontDp(30),
    marginLeft: getWidthDp(10),
  },
  deviceNameText: {
    fontSize: getFontDp(36),
    fontWeight: 'bold',
    // color: colors.grey200,
    width: '75%'
  },
  statusView: {
    justifyContent: 'flex-end',
    flexDirection: 'row',
    marginTop: -getHeightDp(10)
  },
  statusPartView: {
    flexDirection: 'row'
  },
  statusPartView1: {
    flexDirection: 'row',
    marginRight: getWidthDp(20)
  }
})

