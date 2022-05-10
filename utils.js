import _ from 'lodash'
import {
  Alert
} from "react-native";
import AsyncStorage from '@react-native-community/async-storage';

const alertInfo = _.debounce((info) => {
  Alert.alert(
    '提示',
    info,
    [
      { text: '确定', onPress: () => console.log('OK Pressed') },
    ],
    { cancelable: false },
  )
}, 2000, {
  leading: true,
  trailing: false
})



const getToken = async () => {
  const token = await AsyncStorage.getItem('token')
  console.log('token', token)
  return token
}
const getIp = async () => {
  const ip = await AsyncStorage.getItem('ip')
  console.log('ip', ip)
  return ip
}
// url = 'dcmLogin/login',
// userName = 'app',
// password = 'App123321'
export const getLoginFetch = async ({
  url = '',
  userName = '',
  password = '',
  ip = '' }) => {
  const baseUrl = `${ip}/` + url
  console.log('baseUrl', baseUrl)
  let formdata = new FormData();
  formdata.append("userName", userName);
  formdata.append("password", password);
  console.log('baseUrl', userName, password)

  return fetch(baseUrl, {
    method: 'POST',
    headers: {
      // 'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: formdata
  })
    .then((response) => {
      console.log('response', response)
      return response.json()
    })
    .then((responseJson) => {
      if (responseJson?.resultCode === 0) {
        const token = responseJson.data['X-Auth-Token']
        AsyncStorage.setItem('token', token)
        AsyncStorage.setItem('ip', ip)
      }
      return responseJson;
    })
    .catch((error) => {
      console.error(error);
    });
}

export const getFetch = async (url = '', navigation) => {
  const curip = await AsyncStorage.getItem('ip')
  const token = await AsyncStorage.getItem('token')
  const baseUrl = curip + url
  console.log('baseUrl11', baseUrl)
  return fetch(baseUrl, {
    headers: {
      'X-Auth-Token': token
    }
  })
    .then((response) => response.json())
    .then((responseJson) => {
      console.log('responseJson1', responseJson)
      if (responseJson?.resultCode === 401) {
        alertInfo(responseJson?.resultDesc)
        navigation.navigate('Login')
      }
      return responseJson;
    })
    .catch((error) => {
      console.error(error);
    });
}

export const getFetchByUrl = async (url = '', navigation) => {
  const token = await AsyncStorage.getItem('token')
  console.log('baseUrl11222', url)
  return fetch(url, {
    headers: {
      'X-Auth-Token': token
    }
  })
    .then((response) => response.json())
    .then((responseJson) => {
      console.log('responseJson2', responseJson)
      if (responseJson?.resultCode === 401) {
        alertInfo(responseJson?.resultDesc)
        navigation.navigate('Login')
      }
      return responseJson;
    })
    .catch((error) => {
      console.error(error);
    });
}

export const postFetch = async (url = '', formdata, navigation) => {
  const curip = await AsyncStorage.getItem('ip')
  const token = await AsyncStorage.getItem('token')
  console.log('baseUrl1122233', curip)
  const baseUrl = curip + url
  return fetch(baseUrl, {
    method: 'POST',
    headers: {
      'X-Auth-Token': token
    },
    body: formdata
  })
    .then((response) => response.json())
    .then((responseJson) => {
      console.log('responseJson3', responseJson)
      if (responseJson?.resultCode === 401) {
        alertInfo(responseJson?.resultDesc)
        navigation.navigate('Login')
      }
      return responseJson;
    })
    .catch((error) => {
      console.error(error);
    });
}