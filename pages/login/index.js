import * as React from 'react';
import { Button, TextInput, View, Image, StyleSheet, Text, TouchableHighlight, Alert, Modal } from 'react-native';
import { getLoginFetch } from '../../utils'
const portraitUrl = require('../../imgs/1.png');
const allInfo = require('../../global');
import people from './p.png'

function Login({ navigation }) {
  const [userName, onChangeUserName] = React.useState('');
  const [password, onChangePassWord] = React.useState('');
  // const [value, onChangeText] = React.useState('Useless Placeholder');

  const login = async () => {
    const res = await getLoginFetch({ url: 'dcmLogin/login', userName, password })
    console.log('res++', res)
    allInfo.userInfo = res
    if (res?.resultCode === 0) {
      navigation.navigate('Home')
    } else {
      Alert.alert('用户名或者密码错误!')
    }

  }

  return (
    <View style={styles.container}>
      <Image source={people} style={styles.style_image} />
      <TextInput
        style={styles.text_input}
        placeholder={'请输入账号'}
        onChangeText={userName => onChangeUserName(userName)}
        value={userName}
      />

      <TextInput
        secureTextEntry={true}
        style={styles.text_input}
        placeholder={'请输入密码'}
        onChangeText={password => onChangePassWord(password)}
        value={password}
        textContentType={'password'}
      />
      <TouchableHighlight onPress={login} style={styles.style_text_login}>
        <View>
          <Text style={{ color: 'white' }}>登录</Text>
        </View>
      </TouchableHighlight>
    </View >
  );
}

export default Login

const styles = StyleSheet.create({
  container: {
    flex: 1,
    color: 'black'
  },
  text_input: {
    height: 40,
    width: '80%',
    borderColor: 'gray',
    borderWidth: 1,
    marginTop: 30,
    textAlign: 'center',
    alignSelf: 'center',
    borderRadius: 25,
  },
  style_image: {
    marginTop: 50,
    marginBottom: 30,
    height: 80,
    width: 80,
    alignSelf: 'center',
    borderRadius: 50,
    backgroundColor: '#87CEFA'
  },
  style_text_login: {
    width: '80%',
    backgroundColor: '#63B8FF',
    marginTop: 40,
    height: 45,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center'
  }
})