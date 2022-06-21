import { debounce } from 'lodash'
import {
  Alert, Text, Platform
} from "react-native";
import AsyncStorage from '@react-native-community/async-storage';
import { navigate, reset } from './RootNavigation';
const maxNum = 20
export const saveHistorySearchContent = (key, inputv) => {
  AsyncStorage.getItem(key, (err, result) => {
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
  showLoading(loadingText, timeOut = 10000) {
    global.mLoadingComponentRef && global.mLoadingComponentRef.showLoading(loadingText);
    this.timerLoading = setTimeout(() => {
      this.dismissLoading();
    }, timeOut);

  },
  dismissLoading() {
    global.mLoadingComponentRef && global.mLoadingComponentRef.dismissLoading();
    this.timerLoading && clearTimeout(this.timerLoading);
  },
};

export const ConfirmUtil = {//确认框使用
  showModal({ title, message, confirmBtnName, fnConfirm }) {
    global.confirmModalComponentRef && global.confirmModalComponentRef.showModal(title, message, confirmBtnName, fnConfirm);
  },
  closeModal() {
    global.confirmModalComponentRef && global.confirmModalComponentRef.closeModal();
  },
};

export const TopMessageUtil = {
  showLoading({ type, message, time }) {
    console.log(message, '1231132message')
    global.mAlertModalComponentRef && global.mAlertModalComponentRef.showLoading(type, message, time);
    //   this.timerLoading1 = setTimeout(() => {
    //     this.dismissLoading();
    //   }, time);

  },
  dismissLoading() {
    global.mAlertModalComponentRef && global.mAlertModalComponentRef.dismissLoading();
    //   this.timerLoading1 && clearTimeout(this.timerLoading1);
  },
};

const goLogin = () => {
  AsyncStorage.removeItem('token');
  navigate('Login', '')
}

const alertInfo = debounce((info) => {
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
      //console.log( responseJson)
      return responseJson;
    })
    .catch((error) => {
      console.error(error);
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
      return response?.text()
    })
    .then((responseJson) => {
      let res = {}
      if (responseJson) {
        res = JSON.parse(responseJson)
      }
      if (res?.resultCode === 401) {
        isAlert && alertInfo(res?.resultDesc)
        goLogin()
      }
      return res;
    })
    .catch((error) => {
      alertInfo(error)
      goLogin()
    }).finally(() => {
      // LoadingUtil.dismissLoading();
    })
}

export const getFetchByUrl = async (url = '') => {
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

export const postFetch = async (url = '', formdata) => {
  const curip = await AsyncStorage.getItem('ip')
  const token = await AsyncStorage.getItem('token') || ''

  const baseUrl = curip + url

  // LoadingUtil.showLoading();

  return fetch(baseUrl, {
    method: 'POST',
    headers: {
      'X-Auth-Token': token,
      //   "Content-Type": "application/json"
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

export const request = async (url, method = 'GET', data = {}) => {
  const curip = await AsyncStorage.getItem('ip')
  const token = await AsyncStorage.getItem('token') || ''
  const baseUrl = curip + url
  return fetch(baseUrl, {
    method: method,
    headers: {
      'X-Auth-Token': token,
      // "Content-Type": "application/json"
    },
    body: data
  })
    .then((response) => {
      return response?.text()
    })
    .then((responseJson) => {
      let res = {}
      if (responseJson) {
        res = JSON.parse(responseJson)
      }
      if (res?.resultCode === 401) {
        isAlert && alertInfo(res?.resultDesc)
        goLogin()
      }
      return res;
    })
    .catch((error) => {
      alertInfo(error)
      goLogin()
    }).finally(() => {
      // LoadingUtil.dismissLoading();
    })
}

export const getByteLength = (str = '') => {
  let len = 0;
  for (let i = 0; i < str.length; i++) {
    if (str.charCodeAt(i) > 127 || str.charCodeAt(i) == 94) {
      len += 2;
    } else {
      len++;
    }
  }
  return len;
}
// export const setCustomText = () => {
//     const TextRender = Text.render;
//   console.log(Platform.OS)
//     let customStyle = {};
//     // 重点，Fix Android 样式问题
//     if (Platform.OS === "android") {
//       customStyle = {
//         fontFamily: "HarmonyOS_Sans_SC_Regular",
//       };
//     }
//     // 为了方便演示，增加绿色字体
//     // if (Platform.OS === "web") {
//     //   customStyle = {
//     //     lineHeight: "1.5em",
//     //     fontSize: "1.125rem",
//     //     marginVertical: "1em",
//     //     textAlign: "center",
//     //     color: "#00ca20"
//     //   };
//     // }

//     Text.render = function render(props) {
//       let oldProps = props;
//       props = { ...props, style: [customStyle, props.style] };
//       try {
//         return TextRender.apply(this, arguments);
//       } finally {
//         props = oldProps;
//       }
//     };
//   };

export const WarnningsColors = {
  Critical: "#f10000",
  Warning: "#ff5f00",
  Minor: "#fcd818",
}
export const WarnningsKeyToValue = {
  Critical: "严重",
  Warning: "警告",
  Minor: "轻微",
}
