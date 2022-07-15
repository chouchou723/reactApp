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

export default (renderProps, isDarkMode,index) => {
  const { manufacturer, deviceName, healthStatus, ip, serialNum, productName, joinDeviceType, guid, deviceType } = renderProps
  return (
    <Card
      containerStyle={{
        borderRadius: 10, elevation: 5, borderWidth: 0,
        backgroundColor: isDarkMode ? colors.dkGreyBg : colors.pwhite,
        marginTop:index===0?getHeightDp(10):getHeightDp(25)
      }}>
      <TouchableOpacity
        activeOpacity={0.6}
        onPress={() => navigate('deviceDetails', { id: guid, deviceType: deviceType })}>
        <View
          style={{
            marginBottom: getHeightDp(10),
            flexDirection: 'row',
            justifyContent: 'space-between'
          }}>
          <Text numberOfLines={1} style={[styles.deviceNameText, { color: isDarkMode ? colors.pwhite : colors.grey200, }]}>
            {deviceName}
          </Text>
          <MaterialCommunityIcons
            name={healthStatus === 'OK' ? "mood" : 'mood-bad'}
            size={getFontDp(40)}
            color={healthStatus === 'OK' ? colors.ok : colors.critical}
          />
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
  }
})

