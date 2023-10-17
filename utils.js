import { debounce } from 'lodash'
import {
  Alert, Text, Platform
} from "react-native";
import AsyncStorage from '@react-native-community/async-storage';
import { navigate, reset } from './RootNavigation';
import { useScrollToTop } from '@react-navigation/native';
import warnnings from '@/home/components/warnnings';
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
  showModal({ title, message, confirmBtnName, fnConfirm, theme, cb, para }) {
    global.confirmModalComponentRef && global.confirmModalComponentRef.showModal(title, message, confirmBtnName, fnConfirm, theme, cb, para);
  },
  closeModal() {
    global.confirmModalComponentRef && global.confirmModalComponentRef.closeModal();
  },
};

export const TopMessageUtil = {
  showLoading({ type, message, time }) {
    // console.log(message, '1231132message')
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

export const fetchApi = async ({ url, method = 'GET', data = null, isAlert = true }) => {
  const curip = await AsyncStorage.getItem('ip') || ''
  const token = await AsyncStorage.getItem('token') || ''
  console.log(' curip + url', curip + url)
  return fetch(
    url.includes('/dcmLogin/appLogin') ? url : curip + url,
    {
      method,
      body: data || undefined,
      headers: {
        'X-Auth-Token': token
      }
    }
  )
    .then((response) => {
      return response?.text()
    })
    .then((responseJson) => {
      let res = {}
      if (responseJson) {
        res = JSON.parse(responseJson)
      }
      if (res?.resultCode === 401) {
        isAlert && TopMessageUtil.showLoading({ type: 'error', message: res?.resultDesc, time: 3000 });
        LoadingUtil.dismissLoading();
        // isAlert && alertInfo(res?.resultDesc)
        goLogin()
      }
      return res;
    })
    .catch((error) => {
      //   alertInfo(error)
      TopMessageUtil.showLoading({ type: 'error', message: error + '', time: 3000 })
      LoadingUtil.dismissLoading();
      //   goLogin()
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


//number string boolean undefined null object array function symbol 
export const isType = (obj) => {
  let type = "";
  if (typeof obj !== "object") {
    type = typeof obj;
  } else {
    const tempStr = Object.prototype.toString.call(obj);
    type = tempStr.match(/\[object (.*?)\]/)[1].toLowerCase();
  }
  return type
};

export const getList = (arr = [], arrList = [], type = '') => {

  let curArr = arr
  if (type === 'dc') {
    curArr = arr[0]?.children || []
  }
  curArr.map(item => {
    const obj = {}
    obj.name = item.label
    obj.id = item.id
    arrList.push(obj)
    if (item.children) {
      obj.list = []
      getList(item.children, obj.list)
    }
  })
  return arrList
}

export const WarnningsKeyToValue = {
  Critical: "严重",
  Warning: "警告",
  Minor: "轻微",
}

export const nameBlade= {
    managerBlade:'管理刀片',
    serverBlade:'服务器刀片',
    cpu:'处理器',
    memory:'内存',
    connectBlade:'连接刀片',
    power:'电源',
    fans:'风扇',
}
export const nameByServer = {
  cpu: '处理器',
  memory: '内存',
  storages: '存储',
  networkadapters: '网络',
  power: '电源',
  fans: '风扇',
  PCIeDevices: 'PCIe',
}
export const nameByStorages = {
  enclosure_info: '机框',
  controller: '控制器',
  storages: '存储',
  power: '电源',
  backup_power: 'BBU',
  fans: '风扇',
  intf_module: '接口模块',
  // port: '接口',
  // eth_port: 'eth端口',
  // fc_port: 'fc端口',
  // fcoe_port: 'fcoe端口',
  // ib_port: 'ib端端口',
  filesystem: '文件系统',
}
export const deviceNameZh = {
  cpu: '处理器',
  memory: '内存',
  storages: '存储',
  networkadapters: '网络',
  PCIeDevices: 'PCIe',
  boards: '主板',
  chassis: '机箱风扇',
  drive: '驱动',
  manager: '管理器',
  system: '系统',
  volumes: '容量',
  disk: '硬盘',
  lun: 'LUN'
}