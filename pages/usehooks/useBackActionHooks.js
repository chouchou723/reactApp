import React from 'react';
import {
  BackHandler
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';



const useBackActionHooks = (isOpen, setIsOpen) => {
  useFocusEffect(
    React.useCallback(() => {

      const backAction = () => {
        if (isOpen) {
          setIsOpen(false)
          return true
        } else {
          return null;
        }
      };

      const backHandler = BackHandler.addEventListener(
        "hardwareBackPress",
        backAction
      );

      return () => {
        if (isOpen) {
          setIsOpen(false)
        }
        backHandler.remove()
      };
    }, [isOpen, setIsOpen])
  );
}

export default useBackActionHooks