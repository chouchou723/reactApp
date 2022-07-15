import React from 'react';
import {
  View,
  TouchableOpacity, StyleSheet,
} from 'react-native';
import {
  Text,
  Badge,
  Card,
} from '@rneui/themed';
import Icon from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import { colors } from '@config';
import { getHeightDp, getFontDp, getWidthDp } from '@size';
import { navigate } from '../../../RootNavigation';

const wcolors = {
  Critical: colors.critical,
  Warning: colors.warning,
  Minor: colors.minor,
}
const warnTypeObj = {
  Critical: "严重",
  Warning: "警告",
  Minor: "轻微",
}

export default (renderProps, isDarkMode,index) => {
  const { deviceName, ip, message, createTime, severity, objectName } = renderProps
  return (
      <Card
        containerStyle={[styles.cardTitle, { backgroundColor: isDarkMode ? colors.dkGreyBg : colors.pwhite,
            marginTop:index===0?getHeightDp(10):getHeightDp(25) }]}
      >
    <TouchableOpacity
      activeOpacity={0.6}
      onPress={() => navigate('warnDetails', { item: JSON.stringify(renderProps) })}>
        <View
          style={styles.contentView}>
          <Text numberOfLines={1} style={[styles.deviceNameText, { color: isDarkMode ? colors.pwhite : colors.grey200, }]}> {`${deviceName || objectName}`}</Text>
          <Text
            style={{
              // width: '20%',
              fontSize: getFontDp(26),
              color: wcolors[severity]
            }}
          ><Badge badgeStyle={{ backgroundColor: wcolors[severity] }}
            textStyle={{ color: wcolors[severity] }} /> {warnTypeObj[severity]}告警
          </Text>

        </View>
        <Card.Divider style={styles.divider} />
        <View>
          {ip ? (<View style={styles.ipView}>
            <MaterialCommunityIcons name="ip" size={getFontDp(40)} color={colors.blue} />
            <Text style={[styles.ipText, { color: isDarkMode ? colors.pwhite : colors.pblack, }]}>{ip}</Text>

          </View>) : (null)}

          <View style={styles.messageView}>
            <Icon name="alert-circle-outline" size={getFontDp(40)} color={wcolors[severity]} />
            <Text numberOfLines={3}
              style={[styles.textColor, { color: isDarkMode ? colors.pwhite : colors.grey500, }]}>{message}</Text>
          </View>
          <View style={styles.timeView}>
            <Icon name="time-outline" size={getFontDp(40)} color={colors.grey3} />
            <Text style={[styles.labelColor, { color: isDarkMode ? colors.pwhite : colors.grey3, }]}>{createTime}</Text>

          </View>
        </View>
    </TouchableOpacity>
      </Card>

  );
}

const styles = StyleSheet.create({
  cardTitle: { borderRadius: 10, elevation: 5, borderWidth: 0,},
  contentView: {
    marginBottom: getHeightDp(10),
    flexDirection: 'row',
    justifyContent: 'space-between',

  },
  ipView: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: getWidthDp(30),
    marginBottom: getHeightDp(10)
  },
  ipText: {
    // color: colors.grey3,
    fontSize: getFontDp(30),
    marginLeft: getWidthDp(10),
  },

  timeView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: getHeightDp(5)
  },
  messageView: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: getWidthDp(30),
    marginBottom: getHeightDp(10)
    // paddingLeft:getWidthDp(10),
  },
  divider: {
    borderBottomColor: colors.grey100
  },

  textColor: {
    fontWeight: 'bold',
    fontSize: getFontDp(30),
    marginLeft: getWidthDp(10)
  },
  labelColor: {
    // color: colors.grey3,
    fontSize: getFontDp(30),
    marginLeft: getWidthDp(10),
  },
  deviceNameText: {
    fontSize: getFontDp(30),
    //   fontWeight:'bold',
    color: colors.grey200,
    width: '75%'
  }
})

