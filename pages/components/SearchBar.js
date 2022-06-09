import React, { useEffect, useRef } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { Text } from 'react-native-elements';
import Icon from 'react-native-vector-icons/Ionicons';
import { getHeightDp, getWidthDp } from '../../size'
import colors from '../config/colors'
import { useNavigation } from '@react-navigation/native';

export default ({
  onSubmitEditing,
  handleClearInput,
  value,
  onChangeText,
  placeholder
}) => {

  const navigation = useNavigation()
  const inputRef = useRef(null)

  const getfocus = () => {
    if (inputRef?.current?.focus) {
      inputRef.current.focus()
    }
  }

  useEffect(() => {
    getfocus()
  }, [])

  return (
    <View style={{
      width: getWidthDp(680),
      height: getHeightDp(60),
      alignSelf: 'center',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between'
    }}>
      <View
        style={{
          width: getWidthDp(600),
          height: getHeightDp(60),
          backgroundColor: colors.grey5,
          borderRadius: 10,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-around',
          paddingLeft: getWidthDp(10),
          paddingRight: getWidthDp(10)
        }} >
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
          placeholderTextColor={colors.grey4}
          style={{ width: getWidthDp(450), height: getHeightDp(80), color: 'black' }}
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
          <Text style={{ color: colors.feishu1 }}>取消</Text>
        </View>
      </TouchableOpacity>

    </View>

  )
}