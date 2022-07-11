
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
  rightComponent, HeaderTitleProps
}) => {

  return (
    <>
      <View
        style={styles.tabTitle}>
        <HeaderLeft title={title} />
        {rightComponent ? rightComponent : <HeaderRight pathName={pathName} from={from} />}
      </View>
      {HeaderTitleProps ? HeaderTitleProps : null}

    </>
  )
}
const styles = StyleSheet.create({
  tabTitle: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tabFilter: {
    width: '100%',
    height: getHeightDp(80),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: getHeightDp(21),
    paddingLeft: getWidthDp(30),
    paddingRight: getWidthDp(30),
  }
})