import React from 'react';
import {
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';

export default ({ pathName, from }) => {
  const navigation = useNavigation()
  return (
    <View style={{
      flexDirection: 'row',
      justifyContent: 'space-around',
      // width: '50%'
    }}>
      <Icon
        name="ios-search"
        size={25}
        color='black'
        // onPress={handleToSearch}
        onPress={() => navigation.navigate({
          name: pathName,
          params: { from: from }
        })}
      />
    </View>
  )
}

