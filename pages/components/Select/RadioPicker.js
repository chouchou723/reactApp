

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

export default forwardRef(({
  title,
  data
}, ref) => {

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
      <Text style={[styles.title]}>{title}</Text>
      <View
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
        }}>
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
              state === id ?
                commonSty.gjcascadeselectbydiv : commonSty.gjcascadenoselectbydiv,
              {
                width: getWidthDp(200),
                height: getHeightDp(60),
                justifyContent: 'center',
                alignItems: 'center',
                marginTop: getHeightDp(30),
                marginHorizontal: getWidthDp(13)
              }]}>
              <Text
                style={state === id ?
                  commonSty.cascadeselectbyText : commonSty.cascadenoselectbyText}
              >
                {name}</Text>
              {state === id ?
                (<Icon
                  name="ios-checkmark-circle"
                  size={getFontDp(30)}
                  style={{
                    color: colors.feishu7,
                    position: 'absolute',
                    bottom: 0,
                    right: 0
                  }}></Icon>) :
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
})