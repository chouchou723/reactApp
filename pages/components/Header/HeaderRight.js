import React from 'react';
import {
  View,
  StyleSheet
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useDarkMode } from 'react-native-dynamic';
import { colors } from '@config';

export default ({ pathName, from }) => {
  const isDarkMode = useDarkMode()

  const navigation = useNavigation()
  return (
    <View style={styles.container}>
      <Icon
        name="ios-search"
        size={25}
        color={isDarkMode?colors.pwhite:colors.pblack}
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