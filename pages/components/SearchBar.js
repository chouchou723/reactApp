import React, { useEffect, useRef } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet
} from 'react-native';
import { Text } from '@rneui/themed';
import Icon from 'react-native-vector-icons/Ionicons';
import { getFontDp, getHeightDp, getWidthDp } from '@size'
import { colors } from '@config'
import { useNavigation } from '@react-navigation/native';
import { useDynamicValue, useDarkMode } from 'react-native-dynamic';
import { color } from 'react-native-reanimated';

export default ({
  onSubmitEditing,
  handleClearInput,
  value,
  onChangeText,
  placeholder
}) => {

  const navigation = useNavigation()
  const inputRef = useRef(null)
  const isDarkMode = useDarkMode()

  const getfocus = () => {
    if (inputRef?.current?.focus) {
      inputRef.current.focus()
    }
  }

  useEffect(() => {
    getfocus()
  }, [])

  return (
    <View style={styles.container}>
      <View
        style={[styles.main, { backgroundColor: isDarkMode ? colors.greysearch : colors.grey5, }]} >
        <Icon
          name="ios-search"
          size={getFontDp(40)}
          color={colors.grey3}
        />
        <TextInput
          autoFocus={true}
          value={value}
          onChangeText={onChangeText}
          ref={inputRef}
          blurOnSubmit={true}
          underlineColorAndroid="transparent"
          placeholder={placeholder}
          placeholderTextColor={useDynamicValue(colors.grey4, colors.grey3)}
          style={[styles.TextInputSty,{color:isDarkMode?colors.pwhite:colors.pblack}]}
          onSubmitEditing={onSubmitEditing}
        >
        </TextInput>
        {value?(  <TouchableOpacity
         onPress={() => {
          handleClearInput()
          getfocus()
        }}
        >
        <Icon
          name="ios-close"
          size={getFontDp(40)}
          color={colors.grey3}
         
        />
        </TouchableOpacity>):(null)}
      
      
      </View>
    </View>

  )
}

const styles = StyleSheet.create({
  container: {
    width: getWidthDp(600),
    height: getHeightDp(60),
    marginRight:getWidthDp(10),
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  main: {
    width: getWidthDp(600),
    height: getHeightDp(60),
paddingLeft:getWidthDp(20),
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start'
  },
  TextInputSty: {
    width: getWidthDp(460),
    height: getHeightDp(80),
    marginLeft:getWidthDp(20),
    color: colors.pblack
  },
  textColor: {
    color: colors.feishu1
  }
})