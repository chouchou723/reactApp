import React from 'react';
import {
  View,
  StyleSheet
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';

export default ({ pathName, from }) => {
  const navigation = useNavigation()
  return (
    <View style={styles.container}>
      <Icon
        name="ios-search"
        size={25}
        color='black'
        onPress={() => navigation.navigate({
          name: pathName,
          params: { from: from }
        })}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  }
})