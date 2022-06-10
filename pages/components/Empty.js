import React from "react"
import { View, Dimensions } from "react-native"
import { Image, Text } from "react-native-elements"
import colors from "../config/colors"
import { useHeaderHeight } from '@react-navigation/elements';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
// const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

import empty from '../images/empty.png'
import { getWidthDp } from "../../size";


export default ({ otherHeight = 0, isBottom = true }) => {
  const headerHeight = useHeaderHeight();
  const tabBarHeight = isBottom ? useBottomTabBarHeight() : 0;
  const h = windowHeight - headerHeight - tabBarHeight - otherHeight
  return (
    <View style={{
      height: h,
      flexDirection: 'column',
      backgroundColor: colors.bg1,
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <Image
        source={empty}
        style={{ width: getWidthDp(100), height: getWidthDp(100) }}
      />
      <Text style={{ color: colors.grey1 }}>暂无数据</Text>
    </View>
  )
}