import * as React from 'react';
import { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
} from 'react-native';
import AsyncStorage from '@react-native-community/async-storage';

import { fetchApi, TopMessageUtil } from '@utils'
import { Text, Button, Input } from '@rneui/themed'
import { colors } from '@config';
import { getFontDp, getHeightDp, getWidthDp } from '@size';
import { useDarkMode, useDynamicValue } from 'react-native-dynamic';
import { WaterMarkViewCom } from '@components'


const EditPwd = (props) => {
  const isDarkMode = useDarkMode()

  const { navigation } = props
  const [oldpwd, setOldpwd] = useState('');
  const [oriPwd, setOriPwd] = useState('')
  const [newPwd, setNewPwd] = useState('')
  const [confirmPwd, setConfirmPwd] = useState('')
  const [err1, seterr1] = useState('');
  const [err2, seterr2] = useState('');
  const [err3, seterr3] = useState('');


  useEffect(() => {
    const init = async () => {

      const passwordv = await AsyncStorage.getItem('password')
      setOldpwd(passwordv);
    }
    init()
  }, [])

  const isValidNewPwd = () => {
    let value = newPwd;
    if (value.length < 6) {
      seterr2('请输入至少6位');
    } else {
      const regex = new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])[^]{6,30}$')
      if (!regex.test(value)) {
        seterr2('密码中必须包含大写字母、小写字母、数字，至少6个字符，最多30个字符');
      } else {
        seterr2('');
      }
    }
  }

  const onPress = async () => {
    if (!oriPwd) {
      seterr1('请输入原密码')
      return
    }
    if (!newPwd) {
      seterr2('请输入新密码')
      return
    }
    if (!confirmPwd) {
      seterr3('请确认新密码')
      return
    }
    if (err1 || err2 || err3) {
      return
    }
    let formdata = new FormData();

    formdata.append('oldPassword', oriPwd)
    formdata.append('newPassword', newPwd)
    formdata.append('newPwdConfirm', confirmPwd)

    const res = await fetchApi({ url: '/systemSettings/updateUserPassword', method: 'POST', data: formdata })
    console.log(res)
    if (res.resultCode === 0) {
      TopMessageUtil.showLoading({ type: 'success', message: '修改密码成功!', time: 8000 });
      setOriPwd('');
      setNewPwd('');
      setConfirmPwd('');
      seterr1('');
      seterr2('');
      seterr3('');
      AsyncStorage.removeItem('token', (e) => {
        navigation.navigate('Login')
      })
    } else {
      TopMessageUtil.showLoading({ type: 'error', message: res?.resultDesc, time: 4000 });

    }
    // navigation.navigate('zichan', { opt: String(+new Date()) }
    // )
  }


  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => <Button
        title="保存"
        buttonStyle={{ width: getWidthDp(150) }}
        titleStyle={{ color: colors.feishu1, fontWeight: 'bold' }}
        type="clear"
        onPress={onPress}
      />
    });
  }, [oldpwd,oriPwd,newPwd,confirmPwd]);



  return <WaterMarkViewCom>
    <View style={[styles.outContent,]} >
      <View style={[styles.outContentView, { backgroundColor: isDarkMode ? colors.dkGreyBg : colors.pwhite, }]}>
        <View style={styles.inputSty}>
          <View style={styles.titleView}>
            <Text style={styles.textColor}>*</Text>
            <Text style={[styles.inputStyle, { color: isDarkMode ? colors.pwhite : colors.pblack }]}>原密码</Text>
          </View>
          <Input
            secureTextEntry={true}
            inputContainerStyle={styles.inputUserPwd}
            containerStyle={styles.text_input2}
            inputStyle={[styles.inputStyle, { color: isDarkMode ? colors.pwhite : colors.pblack }]}
            placeholder={'请输入原密码'}
            placeholderTextColor={useDynamicValue(colors.grey100, colors.grey200)}
            onBlur={() => {
              if (oriPwd !== oldpwd) {
                seterr1('原密码错误')
              } else {
                seterr1('')
              }
            }}
            onChangeText={password => setOriPwd(password)}
            value={oriPwd}
            textContentType={'password'}
          />

        </View>

        <Text style={styles.errFontSize}>{err1}</Text>


        <View style={styles.inputSty}>
          <View style={styles.titleView}>
            <Text style={styles.textColor}>*</Text>
            <Text style={[styles.inputStyle, { color: isDarkMode ? colors.pwhite : colors.pblack }]}>新密码</Text>
          </View>
          <Input
            secureTextEntry={true}
            inputContainerStyle={styles.inputUserPwd}
            containerStyle={styles.text_input2}
            inputStyle={[styles.inputStyle, { color: isDarkMode ? colors.pwhite : colors.pblack }]}
            placeholder={'请输入原密码'}
            placeholderTextColor={useDynamicValue(colors.grey100, colors.grey200)}
            onBlur={isValidNewPwd}
            onChangeText={password => setNewPwd(password)}
            value={newPwd}
            textContentType={'password'}
          />
        </View>
        <Text style={styles.errFontSize}>{err2}</Text>


        <View style={styles.inputSty}>
          <View style={styles.titleView}>
            <Text style={styles.textColor}>*</Text>
            <Text style={[styles.inputStyle, { color: isDarkMode ? colors.pwhite : colors.pblack }]}>确认新密码</Text>
          </View>
          <Input
            secureTextEntry={true}
            inputContainerStyle={styles.inputUserPwd}
            containerStyle={styles.text_input2}
            inputStyle={[styles.inputStyle, { color: isDarkMode ? colors.pwhite : colors.pblack }]}
            placeholder={'请确认新密码'}
            placeholderTextColor={useDynamicValue(colors.grey100, colors.grey200)}
            onBlur={() => {
              if (confirmPwd !== newPwd) {
                seterr3('两次密码不一致!')
              } else {
                seterr3('')
              }
            }}
            onChangeText={password => setConfirmPwd(password)}
            value={confirmPwd}
            textContentType={'password'}
          />
        </View>
        <Text style={styles.errFontSize}>{err3}</Text>
      </View>
    </View>
  </WaterMarkViewCom>

}

export default EditPwd

const styles = StyleSheet.create({
  outContent: {
    flex: 1,

    justifyContent: 'flex-start',
    alignItems: 'center'
  },
  outContentView: {
    height: getHeightDp(520),
    width: getWidthDp(700),
    borderRadius: 10,
    paddingLeft: getWidthDp(30),
    paddingRight: getWidthDp(30),
    paddingTop: getHeightDp(20),
    marginTop: getHeightDp(40),

  },
  errFontSize: {
    color: colors.critical,
    fontSize: getFontDp(20),
    marginTop: -getHeightDp(20),
    marginLeft: getWidthDp(20)
  },
  inputSty: {
    marginVertical: getHeightDp(20)
  },
  inputUserPwd: {
    borderBottomColor: colors.greyOutline,
    height: getHeightDp(60),
    borderBottomWidth: 0.5
  },
  text_input2: {
    height: getHeightDp(70),
    marginTop: getHeightDp(10),
  },
  inputStyle: {
    fontSize: getFontDp(30),
    // height: getHeightDp(70),
    padding: 0,
    // paddingLeft: getWidthDp(5)
  },
  titleView: {
    flexDirection: 'row',
    marginLeft: getWidthDp(15)
  },
  textColor: {
    color: colors.critical,
    marginRight: getWidthDp(10)
  }
})