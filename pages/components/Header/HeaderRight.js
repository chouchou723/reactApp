import React from 'react';
import {
  View,
  StyleSheet,TouchableOpacity
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useDarkMode } from 'react-native-dynamic';
import { colors } from '@config';
import { getFontDp } from '@size';

export default ({ pathName, from }) => {
  const isDarkMode = useDarkMode()

  const navigation = useNavigation()
  return (
      <TouchableOpacity
      onPress={() => navigation.navigate({
        name: pathName,
        params: { from: from }
      })}
      activeOpacity={0.6}>
      <Icon
        name="ios-search"
        size={getFontDp(50)}
        color={isDarkMode?colors.pwhite:colors.pblack}
       
      />
      </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  }
})