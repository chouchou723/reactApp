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
            {/* <Badge
              status={healthStatus === 'OK' ? 'success' : 'error'}
            />
            &nbsp; */}
            {deviceName}
          </Text>
          <Text>{joinDeviceType?.split('-')[0]}</Text>
        </View>
        <Card.Divider />
        <View style={{ marginTop: -5 }}>
          {[
            { name: 'IP', value: ip },
            { name: '序列号', value: serialNum },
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

