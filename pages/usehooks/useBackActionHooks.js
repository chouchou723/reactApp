import React from 'react';

import { useFocusEffect, CommonActions } from '@react-navigation/native';
import { NativeModules, BackHandler, Alert, Platform } from 'react-native'
const useBackActionHooks = (navigation, clearState) => {
  useFocusEffect(
    React.useCallback(() => {
      const backAction = () => {
        if (global.os === 'android') {
          NativeModules.BackHome.go();
        }
        // Alert.alert("提示", "确定要退出？", [
        //   {
        //     text: "取消",
        //     onPress: () => null,
        //     style: "cancel"
        //   },
        //   {
        //     text: "确定", onPress: () => {
        //       BackHandler.exitApp()
        //     }
        //   }
        // ]);
        return true;
      };
      const backHandler = BackHandler.addEventListener(
        "hardwareBackPress",
        backAction
      );
      return () => backHandler.remove();
    }, [])
  );
  useFocusEffect(
    React.useCallback(() => {
      const unsubscribe = navigation.addListener('tabPress', (e) => {
        // console.log(  navigation,'naguantotal')
        // navigation.reset({
        //     index: 0,
        //     routes: [{ name: 'devices' }],
        //   });
        //         navigation.navigatePress();
        //   console.log(e,'eeeeeeeeee');
        //   navigation.dispatch(
        //     CommonActions.navigate({
        //       name: 'Profile',
        //       params: {},
        //     })
        //   );
        //   const last = navigation.getState().history;
        //   if(last.slice(-1).key.indexOf())
        //   if(e.target.indexOf('warnnings-')===-1){
        clearState()

        // }
      });

      return unsubscribe;
    },
      [navigation.getState().index, clearState]
    )
  );
}

export default useBackActionHooks