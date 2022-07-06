

import React, {
  useState,
  forwardRef,
  useImperativeHandle
} from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Text } from 'react-native-elements';
import Icon from 'react-native-vector-icons/Ionicons';
import { colors, commonSty } from '@config'
import { getHeightDp, getWidthDp, getFontDp } from '@size'
import { useDarkMode } from 'react-native-dynamic';

export default forwardRef(({
  title,
  data
}, ref) => {
  const isDarkMode = useDarkMode()

  const [state, setState] = useState(undefined)

  const handelSetState = (value) => {
    setState(value)
  }

  const handleClearState = () => {
    setState(undefined)
  }

  const handleGetState = () => {
    return state
  }

  useImperativeHandle(ref, () => ({
    handleClearState,
    handelSetState,
    handleGetState
  }));

  return (
    <>
      <Text style={[styles.title, { color: isDarkMode ? colors.pwhite : colors.pblack }]}>{title}</Text>
      <View
        style={styles.container}>
        {data.map(({ name, id }) =>
          <TouchableOpacity
            key={id}
            onPress={() => {
              if (id === state) {
                setState(undefined)
              } else {
                setState(id)
              }
            }}>
            <View style={[
              state === id ? {
                backgroundColor: colors.blue100,
              } : { backgroundColor: isDarkMode ? colors.greyBlack : colors.grey50, },
              styles.selectView
            ]}>
              <Text
                style={state === id ?
                  {
                    color: colors.feishu7,
                    fontWeight: 'bold',
                    fontSize: getFontDp(28)
                  } : {
                    color: isDarkMode ? colors.pwhite : colors.pblack,
                    fontSize: getFontDp(28)
                  }}
              >
                {name}</Text>
              {state === id ?
                (<Icon
                  name="ios-checkmark-circle"
                  size={getFontDp(30)}
                  style={styles.iconSty}></Icon>) :
                (null)}

            </View>
          </TouchableOpacity>
        )}
      </View>
    </>
  )
})

const styles = StyleSheet.create({
  title: {
    fontSize: getFontDp(32),
    marginTop: getHeightDp(30)
  },
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  selectView: {
    width: getWidthDp(200),
    height: getHeightDp(60),
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: getHeightDp(30),
    marginHorizontal: getWidthDp(13)
  },
  iconSty: {
    color: colors.feishu7,
    position: 'absolute',
    bottom: 0,
    right: 0
  }
})