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
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import colors from '../../config/colors';
import { hdp } from '../../../size';
import { navigate } from '../../../RootNavigation';

export default (renderProps) => {
  const { deviceName, healthStatus, ip, serialNum, joinDeviceType, guid } = renderProps.item
  return (
    <TouchableHighlight
      activeOpacity={0.6}
      underlayColor={colors.bg1}
      onPress={() => navigate('deviceDetails', { id: guid })}>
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
          <MaterialCommunityIcons
            name={healthStatus === 'OK' ? "mood" : 'mood-bad'}
            size={20}
            color='black'
          />
          {/* <Text
            style={{
              // width: '20%',
              fontSize: 12,
              color: colors.grey1
            }}
          >{joinDeviceType?.split('-')[0]}
          </Text> */}

        </View>
        <Card.Divider />
        <View>
          <Text style={{ color: colors.grey1 }}><Text style={{ color: 'black' }}>IP:</Text>&nbsp;{ip}</Text>
          <Text style={{ color: colors.grey1 }}><Text style={{ color: 'black' }}>序列号:</Text>&nbsp;{serialNum}</Text>
        </View>
      </Card>
    </TouchableHighlight>

  );
}



