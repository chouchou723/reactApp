import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-community/async-storage';

const UserInfoHooks = () => {
  const [userInfo, setUserInfo] = useState({ userName: 'N/A' })

  useEffect(() => {
    const getUserInfo = async () => {
      const res = await AsyncStorage.getItem('userInfo')
      res && setUserInfo(JSON.parse(res))
    }
    getUserInfo();
  }, [])

  return userInfo;
}

export default UserInfoHooks