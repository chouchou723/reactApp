import React from "react"
import { View, Dimensions, StyleSheet } from "react-native"
import { Text } from "@rneui/themed"
import { colors } from "@config"
import { getHeightDp, getWidthDp } from '@size';


export default ({ count = 0,type=''  }) => {
  return (
    <View style={[styles.container,{paddingBottom:type?getHeightDp(10):0}]}><Text style={styles.textSty}>共{count}条</Text></View>
  )
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent:"center",
    marginTop:getHeightDp(10)
  },
  textSty: {
    color: colors.grey100
  }
})