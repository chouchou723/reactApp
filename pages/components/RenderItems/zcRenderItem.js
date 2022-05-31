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
import colors from '../../config/colors';
import { hdp } from '../../../size';
import { navigate } from '../../../RootNavigation';

export default (renderProps) => {

  const { manufacturer, deviceName, healthStatus = '', ip, serialNum, joinDeviceType, guid } = renderProps.item

  return (
    <TouchableHighlight
      activeOpacity={0.6}
      underlayColor={colors.bg1}
      onPress={() => navigate('zichan_details', { guid: guid })}
    >
      <Card containerStyle={{ borderRadius: 10 }}>
        <View
          style={{
            marginBottom: hdp(10),
            flexDirection: 'row',
            justifyContent: 'space-between'
          }}>
          <Text numberOfLines={1} style={{ width: '75%' }}>
            <Badge
              status={healthStatus === 'OK' ? 'success' : 'error'}
            />
            &nbsp;{deviceName}
          </Text>

          <Text
            style={{
              fontSize: 12,
              color: colors.grey1
            }}
          >{joinDeviceType?.split('-')[0]}
          </Text>

        </View>
        <Card.Divider />
        <View>
          <Text style={{ color: colors.grey1 }}>IP:&nbsp;{ip}</Text>
          <Text style={{ color: colors.grey1 }}>序列号:&nbsp;{serialNum}</Text>
          <Text style={{ color: colors.grey1 }}>厂商型号:&nbsp;{manufacturer}</Text>
        </View>
      </Card>
    </TouchableHighlight>

  );
}



