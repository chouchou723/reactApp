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
import { colors } from '@config';
import { getHeightDp, getWidthDp, getFontDp } from '@size';
import { navigate } from '../../../RootNavigation';

export default (renderProps, isDarkMode, index, queryExtensionField) => {

  // const isDarkMode = useDarkMode()
  const { deviceName, ip, serialNum, assetStatus, manufacturer, productName, deviceType, joinDeviceType, guid } = renderProps;

  const colorList = {
    //   1: '#229efd',
    //   2: '#6863fb',
    // 3: '#1fd0a2',
    // 4: '#ffc801',
    // 5: '#e80000',
    // 6: '#ff6106',
    // 7: '#d65683',
    // 8: '#aeb4b9',
    'receive': '#229efd',
    'reserve': '#6863fb',
    'onShelf': '#1fd0a2',
    'offShelf': '#ffc801',
    'emigrate': '#e80000',
  }
  const assetText = {
    'receive': '已接收',
    'reserve': '已入库',
    'onShelf': '已上架',
    'offShelf': '已下架',
    'emigrate': '已迁出',
  }
  //   const dt = deviceType.split('-')[0];
  const color = colorList[assetStatus]
  return (
    <Card containerStyle={[styles.cardTitle, { backgroundColor: isDarkMode ? colors.dkGreyBg : colors.pwhite, marginTop: index === 0 ? getHeightDp(10) : getHeightDp(25) }]}>
      <TouchableOpacity
        activeOpacity={0.6}
        onPress={() => navigate('zichan_details', { guid: guid })}>
        <View
          style={styles.title}>
          <Text numberOfLines={1} style={[styles.deviceNameText, { color: isDarkMode ? colors.pwhite : colors.grey200, }]}>
            {deviceName}
          </Text>
          <Text style={[styles.deviceTypeTitle, { color: color, borderColor: color }]}>{assetText[assetStatus]}</Text>
        </View>
        <Card.Divider style={styles.divider} />
        <View>
          {[
            { name: 'IP', value: ip || '暂无' },
            { name: '序列号', value: serialNum || '暂无' },
            { name: '设备类型', value: joinDeviceType || '暂无' },
            { name: '厂商', value: manufacturer || '暂无' },
            { name: '型号', value: productName || '暂无' },
          ].map(({ name, value }, index) => <View style={styles.itemView} key={index + 'zcrit'}>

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
  cardTitle: {
    borderRadius: 10, elevation: 5, borderWidth: 0,
  },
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

    // fontWeight:'bold',
    fontSize: getFontDp(30),
  },
  labelColor: {

    fontSize: getFontDp(30),
    marginLeft: getWidthDp(10),
  },
  deviceNameText: {
    fontSize: getFontDp(36),
    fontWeight: 'bold',

    width: '75%'
  }
})

