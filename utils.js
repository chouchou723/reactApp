import _ from 'lodash'
import {
  Alert
} from "react-native";
import AsyncStorage from '@react-native-community/async-storage';
import { navigate, reset } from './RootNavigation';

const maxNum = 20
export const saveHistorySearchContent = (key, inputv) => {
  AsyncStorage.getItem(key, (err, result) => {
    console.log('err', err)
    console.log('result', result)
    if (!err) {
      const arr = result ? result.split(',') : []

      const index = arr.indexOf(inputv)

      if (index !== -1) { // 去重
        arr.splice(index, 1)
      }

      arr.unshift(inputv)

      if (arr.length > maxNum) {
        arr.pop()
      }
      AsyncStorage.setItem(key, arr.toString())
    }
  });
}

export const getHistorySearchContent = (key) => {
  return AsyncStorage.getItem(key);
}

export const removeHistorySearchContent = (key) => {
  return AsyncStorage.removeItem(key);
}

export const LoadingUtil = {
  showLoading(timeOut = 10000) {
    global.mLoadingComponentRef && global.mLoadingComponentRef.showLoading();
    this.timerLoading = setTimeout(() => {
      this.dismissLoading();
    }, timeOut);

  },
  dismissLoading() {
    global.mLoadingComponentRef && global.mLoadingComponentRef.dismissLoading();
    this.timerLoading && clearTimeout(this.timerLoading);
  },
};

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
  let formdata = new FormData();
  formdata.append("userName", userName);
  formdata.append("password", password);

  // LoadingUtil.showLoading();

  return fetch(baseUrl, {
    method: 'POST',
    headers: {
      // 'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: formdata
  })
    .then((response) => {
      return response.json()
    })
    .then((responseJson) => {
      console.log('responseJson===============******', responseJson)
      return responseJson;
    })
    .catch((error) => {
      console.error('error=========================******', error);
    }).finally(() => {
      //  LoadingUtil.dismissLoading();
    })
}

export const getFetch = async (url = '', isAlert = true) => {
  const curip = await AsyncStorage.getItem('ip')
  const token = await AsyncStorage.getItem('token') || ''
  const baseUrl = curip + url

  // LoadingUtil.showLoading();

  return fetch(baseUrl, {
    headers: {
      'X-Auth-Token': token,
      // "Content-Type": "application/json"
    }
  })
    .then((response) => {
      return response?.json()
    })
    .then((responseJson) => {
      if (responseJson?.resultCode === 401) {
        console.log('responseJson?.resultDesc', responseJson?.resultDesc)
        isAlert && alertInfo(responseJson?.resultDesc)
        goLogin()
      }
      return responseJson;
    })
    .catch((error) => {
      alertInfo(error)
      goLogin()
    }).finally(() => {
      // LoadingUtil.dismissLoading();
    })
}

export const getFetchByUrl = async (url = '', navigation) => {
  const token = await AsyncStorage.getItem('token') || ''

  // LoadingUtil.showLoading();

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
    }).finally(() => {
      // LoadingUtil.dismissLoading();
    })
}

export const postFetch = async (url = '', formdata, navigation) => {
  const curip = await AsyncStorage.getItem('ip')
  const token = await AsyncStorage.getItem('token') || ''

  const baseUrl = curip + url

  // LoadingUtil.showLoading();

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
      if (responseJson?.resultCode === 401) {
        alertInfo(responseJson?.resultDesc)
        goLogin()
      }
      return responseJson;
    })
    .catch((error) => {
      alertInfo(error)
      goLogin()
    }).finally(() => {
      // LoadingUtil.dismissLoading();
    })
}


