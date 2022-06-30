import React from 'react';
import {
  View,
  TouchableHighlight,
  StyleSheet
} from 'react-native';
import {
  Text,
  Card,
} from '@rneui/themed';
import { colors } from '@config';
import { getHeightDp, getWidthDp, getFontDp } from '@size';
import { navigate } from '../../../RootNavigation';
export default (renderProps) => {
  const { deviceName, ip, serialNum, manufacturer, productName, deviceType, joinDeviceType, guid } = renderProps.item;
  //   {
  //     c1: '#229efd',
  //     c2: '#5badff'
  //   },
  //   {
  //     c1: '#6863fb',
  //     c2: '#918ee8'
  //   },
  //   {
  //     c1: '#1fd0a2',
  //     c2: '#60d6b7'
  //   },
  //   {
  //     c1: '#ffc801',
  //     c2: '#e6cc6c'
  //   },
  //   {
  //     c1: '#e80000',
  //     c2: '#e43f3f'
  //   },
  //   {
  //     c1: '#ff6106',
  //     c2: '#ff955e'
  //   },
  //   {
  //     c1: '#d65683',
  //     c2: '#e494b0'
  //   },
  //   {
  //       c1: '#aeb4b9',
  //     c2: '#cccccc'
  //   },
  //   {
  //     c1: '#a6e582',
  //     c2: '#bcdea8'
  //   },
  const colorList = {
    1: '#229efd',
    2: '#6863fb',
    3: '#1fd0a2',
    4: '#ffc801',
    5: '#e80000',
    6: '#ff6106',
    7: '#d65683',
    8: '#aeb4b9',
  }
  const dt = deviceType.split('-')[0];
  const color = colorList[dt]
  return (
    <TouchableHighlight
      activeOpacity={0.6}
      underlayColor={colors.bg1}
      onPress={() => navigate('zichan_details', { guid: guid })}>
      <Card containerStyle={styles.cardTitle}>
        <View
          style={styles.title}>
          <Text numberOfLines={1} style={styles.deviceNameText}>
            {deviceName}
          </Text>
          <Text style={[styles.deviceTypeTitle, { color: color, borderColor: color }]}>{joinDeviceType?.split('-')[0]}</Text>
        </View>
        <Card.Divider style={styles.divider} />
        <View>
          {[
            { name: 'IP', value: ip || '暂无' },
            { name: '序列号', value: serialNum || '暂无' },
            { name: '厂商', value: manufacturer || '暂无' },
            { name: '型号', value: productName || '暂无' },
          ].map(({ name, value }, index) => <View style={styles.itemView} key={index + 'zcrit'}>

            <Text style={styles.textColor}>{name}:</Text>
            <Text style={styles.labelColor}>{value}</Text>
          </View>
          )}
        </View>
      </Card>
    </TouchableHighlight>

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
    color: colors.grey500,
    // fontWeight:'bold',
    fontSize: getFontDp(30),
  },
  labelColor: {
    color: colors.grey3,
    fontSize: getFontDp(30),
    marginLeft: getWidthDp(10),
  },
  deviceNameText: {
    fontSize: getFontDp(36),
    fontWeight: 'bold',
    color: colors.grey200,
    width: '75%'
  }
})

