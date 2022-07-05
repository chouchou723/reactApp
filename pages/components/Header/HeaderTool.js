
import React from 'react';
import {
  View, StyleSheet
} from 'react-native';
import { HeaderLeft, HeaderRight } from '@components/Header'
import { getHeightDp, getWidthDp } from '@size'
export default ({
  title,
  pathName,
  from,
  HeaderTitleProps
}) => {

  return (
    <>
      <View
        style={styles.tabTitle}>
        <HeaderLeft title={title} />
        <HeaderRight pathName={pathName} from={from} />
      </View>
      <View
        style={styles.tabFilter}
      >
        {HeaderTitleProps}
      </View>
    </>
  )
}
const styles = StyleSheet.create({
    tabTitle:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
      },
  tabFilter: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: getHeightDp(21),
    paddingLeft: getWidthDp(30),
    paddingRight: getWidthDp(30),
  }
})