import React from 'react';
import {
  View,
} from 'react-native';

import Icon from 'react-native-vector-icons/Ionicons';

export default ({ handleToSearch }) => {
  return (
    <View style={{
      flexDirection: 'row',
      justifyContent: 'space-around',
      // width: '25%'
    }}>
      <Icon
        name="ios-search"
        size={25}
        color='black'
        onPress={handleToSearch}
      />
    </View>
  )
}

