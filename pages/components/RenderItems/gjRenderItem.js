import React from 'react';
import {
  View,
  TouchableHighlight,
} from 'react-native';
import {
  Text,
  Badge,
  Card,
} from 'react-native-elements';
import Icon from 'react-native-vector-icons/Ionicons';
import colors from '../../config/colors';
import { getHeightDp } from '../../../size';
import { navigate } from '../../../RootNavigation';

const wcolors = {
  Critical: "red",
  Warning: "#DAA520",
  Minor: "#FFDAB9",
}
const warnTypeObj = {
  Critical: "严重",
  Warning: "警告",
  Minor: "轻微",
}

export default (renderProps) => {
  const { deviceName, ip, message, createTime, severity, objectName } = renderProps.item
  return (
    <TouchableHighlight
      activeOpacity={0.6}
      underlayColor={colors.bg1}
      onPress={() => navigate('warnDetails', { item: renderProps })}>
      <Card
        containerStyle={{
          borderRadius: 10,
          elevation: 5,
          borderWidth: 0,
          // backgroundColor: colors.bg1
        }}
      >
        <View
          style={{
            marginBottom: getHeightDp(10),
            flexDirection: 'row',
            justifyContent: 'space-between',

          }}>
          <Text numberOfLines={1} style={{ width: '75%' }}> {`${deviceName || objectName} ${ip ? `(IP:${ip})` : ''}`}</Text>
          <Text
            style={{
              // width: '20%',
              fontSize: 12,
              color: colors.grey1
            }}
          ><Badge badgeStyle={{ backgroundColor: wcolors[severity] }} />&nbsp;{warnTypeObj[severity]}告警
          </Text>

        </View>
        <Card.Divider />
        <View>
          <View style={{
            flexDirection: 'row',
            alignItems: 'center'
          }}>
            <Icon name="alert-circle-outline" size={17} color={colors.primary2} />
            <Text numberOfLines={1}
              style={{ color: colors.grey1 }}>&nbsp;{message}</Text>
          </View>
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: getHeightDp(5)
          }}>
            <Icon name="time-outline" size={18} color={colors.primary2} />
            <Text style={{ color: colors.grey1 }}>&nbsp;{createTime}</Text>
          </View>
        </View>
      </Card>
    </TouchableHighlight>

  );
}



