import _ from 'lodash'
import {
  Alert,
  Modal,
  StyleSheet,
  Text,
  TouchableHighlight,
  View
} from "react-native";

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


let token = ''
let curip = ''
// url = 'dcmLogin/login',
// userName = 'app',
// password = 'App123321'
export const getLoginFetch = async ({ url = '', userName = '', password = '', ip = '' }) => {
  curip = ip
  const baseUrl = `${curip}/` + url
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
        token = responseJson.data['X-Auth-Token']
      }
      return responseJson;
    })
    .catch((error) => {
      console.error(error);
    });
}

export const getFetch = (url = '', navigation) => {
  const baseUrl = `${curip}/` + url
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

export const getFetchByUrl = (url = '', navigation) => {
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

export const postFetch = (url = '', formdata, navigation) => {
  const baseUrl = `${curip}/` + url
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