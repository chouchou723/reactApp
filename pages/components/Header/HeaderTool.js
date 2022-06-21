
import React from 'react';
import {
  View,StyleSheet
} from 'react-native';
import { HeaderLeft, HeaderRight } from '@components/Header'
import { getHeightDp,getWidthDp } from '@size'
export default ({
  title,
  pathName,
  from,
  HeaderTitleProps
}) => {

  return (
    <View style={{
      // flexDirection: 'column',
      // height: '100%',
    }}>
      {/* <View
        style={{
          width: '100%',
          marginTop: getHeightDp(10),
        }}> */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <HeaderLeft title={title} />
          <HeaderRight pathName={pathName} from={from} />
        </View>

      {/* </View> */}
      <View
        style={styles.tabFilter}
      >
        {HeaderTitleProps}

      </View>
    </View >
  )
}
const styles = StyleSheet.create({
    tabFilter:{
       width:'100%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: getHeightDp(21),
        paddingLeft:getWidthDp(30),
        paddingRight:getWidthDp(30),
      //   marginBottom: getHeightDp(10),
        // alignSelf: 'center',
      }
})