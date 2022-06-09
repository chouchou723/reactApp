import React from 'react';

import { useFocusEffect } from '@react-navigation/native';

const useBackActionHooks = (navigation, clearState) => {

  useFocusEffect(
    React.useCallback(() => {
      const unsubscribe = navigation.addListener('blur', (e) => {

        clearState()
      });

      return unsubscribe;
    },
      [navigation.getState().index, clearState]
    )
  );
}

export default useBackActionHooks