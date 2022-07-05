import React from 'react';
import {
  View,
  TouchableHighlight, StyleSheet,
} from 'react-native';
import {
  Text,
  Badge,
  Card,
} from 'react-native-elements';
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

export default (renderProps, isDarkMode) => {
  const { deviceName, ip, message, createTime, severity, objectName } = renderProps
  return (
    <TouchableHighlight
      activeOpacity={0.6}
      underlayColor={colors.bg1}
      onPress={() => navigate('warnDetails', { item: JSON.stringify(renderProps) })}>
      <Card
        containerStyle={[styles.cardTitle, { backgroundColor: isDarkMode ? colors.dkGreyBg : colors.pwhite }]}
      >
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
            <MaterialCommunityIcons name="ip" size={20} color={colors.blue} />
            <Text style={[styles.ipText, { color: isDarkMode ? colors.pwhite : colors.pblack, }]}>{ip}</Text>

          </View>) : (null)}

          <View style={styles.messageView}>
            <Icon name="alert-circle-outline" size={20} color={wcolors[severity]} />
            <Text numberOfLines={3}
              style={[styles.textColor, { color: isDarkMode ? colors.pwhite : colors.grey500, }]}>{message}</Text>
          </View>
          <View style={styles.timeView}>
            <Icon name="time-outline" size={20} color={colors.grey3} />
            <Text style={[styles.labelColor, { color: isDarkMode ? colors.pwhite : colors.grey3, }]}>{createTime}</Text>

          </View>
        </View>
      </Card>
    </TouchableHighlight>

  );
}

const styles = StyleSheet.create({
  cardTitle: { borderRadius: 10, elevation: 5, borderWidth: 0, },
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

