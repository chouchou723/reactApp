import React, { useEffect, useRef } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet
} from 'react-native';
import { Text } from 'react-native-elements';
import Icon from 'react-native-vector-icons/Ionicons';
import { getHeightDp, getWidthDp } from '@size'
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
        style={[styles.main, { backgroundColor: isDarkMode ? colors.greyOutline : colors.grey5, }]} >
        <Icon
          name="ios-search"
          size={20}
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
          style={[styles.TextInputSty]}
          onSubmitEditing={onSubmitEditing}
        >
        </TextInput>
        <Icon
          name="ios-close"
          size={20}
          color={colors.grey3}
          onPress={() => {
            handleClearInput()
            getfocus()
          }}
        />
      </View>

      <TouchableOpacity
        onPress={() => {
          handleClearInput()
          navigation.goBack()
        }}>
        <View>
          <Text style={styles.textColor}>取消</Text>
        </View>
      </TouchableOpacity>

    </View>

  )
}

const styles = StyleSheet.create({
  container: {
    width: getWidthDp(680),
    height: getHeightDp(60),
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  main: {
    width: getWidthDp(600),
    height: getHeightDp(60),

    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingLeft: getWidthDp(10),
    paddingRight: getWidthDp(10)
  },
  TextInputSty: {
    width: getWidthDp(450),
    height: getHeightDp(80),
    color: colors.pblack
  },
  textColor: {
    color: colors.feishu1
  }
})