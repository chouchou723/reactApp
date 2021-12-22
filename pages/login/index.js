import * as React from 'react';
import { View, Image, StyleSheet, Alert } from 'react-native';
import { getLoginFetch } from '../../utils'

const allInfo = require('../../global');
import people from './p.png'
import { Input, Button } from 'react-native-elements';
import Icon from 'react-native-vector-icons/FontAwesome';

function Login({ navigation }) {
  const [userName, onChangeUserName] = React.useState('');
  const [password, onChangePassWord] = React.useState('');
  const [ipValue, onChangeIpValue] = React.useState('');
  // const [value, onChangeText] = React.useState('Useless Placeholder');

  const login = async () => {
    if (!ipValue) {
      Alert.alert('IP不能为空!')
      return
    }
    const res = await getLoginFetch({ url: 'dcmLogin/login', userName, password, ip: ipValue })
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
      <Input
        style={styles.text_input}
        placeholder={'请输入账号'}
        onChangeText={userName => onChangeUserName(userName)}
        value={userName}
        leftIcon={
          <Icon
            name='user'
            size={24}
            color='black'
          />
        }
      />

      <Input
        secureTextEntry={true}
        style={styles.text_input}
        placeholder={'请输入密码'}
        onChangeText={password => onChangePassWord(password)}
        value={password}
        textContentType={'password'}
        leftIcon={
          <Icon
            name='key'
            size={24}
            color='black'
          />
        }
      />
      <Input
        style={styles.text_input}
        placeholder={'请输入IP'}
        onChangeText={value => onChangeIpValue(value)}
        value={ipValue}
        leftIcon={
          <Icon
            name='leaf'
            size={24}
            color='black'
          />
        }
      />
      <View>
        <Button
          buttonStyle={{ margin: 10 }}
          onPress={login}
          icon={
            <Icon
              name="arrow-right"
              size={15}
              color="white"
            />
          }
          title="登录"
        />
      </View>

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
    // height: 40,
    width: '80%',
    // borderColor: 'gray',
    // borderWidth: 1,
    // marginTop: 30,
    // textAlign: 'center',
    // alignSelf: 'center',
    // borderRadius: 25,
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