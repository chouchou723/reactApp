import _ from 'lodash'
import {
  Alert
} from "react-native";
import AsyncStorage from '@react-native-community/async-storage';
import { navigate, reset } from './RootNavigation';

const goLogin = () => {
  navigate('Login', '')
}

const alertInfo = _.debounce((info) => {
  Alert.alert(
    '提示',
    info + '',
    [
      { text: '确定', onPress: () => console.log('OK Pressed') },
    ],
    { cancelable: false },
  )
}, 2000, {
  leading: true,
  trailing: false
})

// const goLogin = () => {
//   useNavigation.replace('Login')
// }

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
      return responseJson;
    })
    .catch((error) => {
      console.error(error);
    });
}

export const getFetch = async (url = '', isAlert = true) => {
  const curip = await AsyncStorage.getItem('ip')
  const token = await AsyncStorage.getItem('token') || ''
  const baseUrl = curip + url
  console.log('baseUrl11', baseUrl)
  return fetch(baseUrl, {
    headers: {
      'X-Auth-Token': token,
      // "Content-Type": "application/json"
    }
  })
    .then((response) => {
      console.log('response', response)
      return response?.json()
    })
    .then((responseJson) => {
      console.log('responseJson1', responseJson)
      if (responseJson?.resultCode === 401) {
        isAlert && alertInfo(responseJson?.resultDesc)
        goLogin()
      }
      return responseJson;
    })
    .catch((error) => {
      console.log('error', error)
      alertInfo(error)
      goLogin()
    });
}

export const getFetchByUrl = async (url = '', navigation) => {
  const token = await AsyncStorage.getItem('token') || ''
  console.log('baseUrl11222', url)
  return fetch(url, {
    headers: {
      'X-Auth-Token': token,
      "Content-Type": "application/json"
    }
  })
    .then((response) => response.json())
    .then((responseJson) => {
      console.log('responseJson2', responseJson)
      if (responseJson?.resultCode === 401) {
        alertInfo(responseJson?.resultDesc)
        goLogin()
      }
      return responseJson;
    })
    .catch((error) => {
      alertInfo(error)
      goLogin()
    });
}

export const postFetch = async (url = '', formdata, navigation) => {
  const curip = await AsyncStorage.getItem('ip')
  const token = await AsyncStorage.getItem('token') || ''
  console.log('baseUrl1122233', curip)
  const baseUrl = curip + url
  return fetch(baseUrl, {
    method: 'POST',
    headers: {
      'X-Auth-Token': token,
      "Content-Type": "application/json"
    },
    body: formdata
  })
    .then((response) => response.json())
    .then((responseJson) => {
      console.log('responseJson3', responseJson)
      if (responseJson?.resultCode === 401) {
        alertInfo(responseJson?.resultDesc)
        goLogin()
      }
      return responseJson;
    })
    .catch((error) => {
      alertInfo(error)
      goLogin()
    });
}