import React from 'react';
import {
  View,
  TouchableHighlight,
  StyleSheet
} from 'react-native';
import {
  Text,
  Badge,
  Card,
} from 'react-native-elements';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialIcons';
import colors from '../../config/colors';
import { hdp } from '../../../size';
import { navigate } from '../../../RootNavigation';

export default (renderProps) => {
  const { manufacturer, deviceName, healthStatus, ip, serialNum, joinDeviceType, guid } = renderProps.item
  return (
    <TouchableHighlight
      activeOpacity={0.6}
      underlayColor={colors.bg1}
      onPress={() => navigate('deviceDetails', { id: guid })}>
      <Card containerStyle={{ borderRadius: 10, elevation: 5, borderWidth: 0 }}>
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
            color={colors.primary}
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
          {[
            { name: 'IP', value: ip },
            { name: '序列号', value: serialNum },
            { name: '设备类型', value: joinDeviceType?.split('-')[0] },
            { name: '厂商', value: manufacturer }
          ].map(({ name, value }, index) =>
            <Text key={index} style={styles.textColor}>
              <Text style={styles.labelColor}>{name}:</Text>
              &nbsp;{value}
            </Text>
          )}
        </View>
      </Card>
    </TouchableHighlight>

  );
}

const styles = StyleSheet.create({
  textColor: {
    colors: colors.grey1,
    marginTop: 5
  },
  labelColor: {
    color: 'black'
  }
})

