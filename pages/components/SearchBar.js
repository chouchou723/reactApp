import React, { useEffect, useRef } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Dimensions
} from 'react-native';
import { Text, Button } from 'react-native-elements';
import Icon from 'react-native-vector-icons/Ionicons';
const { width, height } = Dimensions.get("window"); //第一种写法
import { hdp, wdp } from '../../size'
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
      width: wdp(380),
      height: hdp(30),
      alignSelf: 'center',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between'
    }}>
      <View
        style={{
          width: wdp(330),
          height: hdp(30),
          backgroundColor: colors.grey5,
          borderRadius: wdp(10),
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-around',
          paddingLeft: wdp(5),
          paddingRight: wdp(5)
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
          style={{ width: wdp(250), height: hdp(50), color: 'black' }}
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

      {/* <Button
        onPress={() => {
          handleClearInput()
          navigation.goBack()
        }}
        titleStyle={{ height: hdp(23), color: colors.feishu1 }}
        title="取消"
        type="clear"
      /> */}
    </View>

  )
}