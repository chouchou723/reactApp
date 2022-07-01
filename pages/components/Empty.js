import React from "react"
import { View, Dimensions } from "react-native"
import {  Text } from "@rneui/themed"
import { colors } from "@config"
import { useHeaderHeight } from '@react-navigation/elements';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
// const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
import { getHeightDp } from '@size';

import Lottie from 'lottie-react-native';

// import empty from '../images/nodata.png'
// import { getWidthDp } from "@size";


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
      {/* <Image
        source={empty}
        style={{ width: getWidthDp(200), height: getWidthDp(200) }}
      /> */}
        <Lottie 
     key="testlottie"
      source={require('../home/components/lottieHomeIcon/icon/empyt.json')}
      loop={false}
      autoPlay
      style={{height:getHeightDp(300),backgroundColor:'transparent'}}

    />
      <Text style={{ color: colors.grey2 }}>空空如也</Text>
    </View>
  )
}