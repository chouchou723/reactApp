import React, { useEffect } from 'react';
import {
  BackHandler
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';



const useBackActionHooks = (isOpen, setIsOpen, scrollRef) => {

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

      if (scrollRef?.current?.scrollToOffset) {
        scrollRef.current.scrollToOffset({ offset: 0 })
      }

      return () => {
        if (isOpen) {
          setIsOpen(false)
        }
        backHandler.remove()
      };
    }, [isOpen, setIsOpen, scrollRef?.current])
  );
}

export default useBackActionHooks