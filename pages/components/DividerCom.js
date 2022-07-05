import React from 'react';
import { Divider, Text } from 'react-native-elements';
import { View, StyleSheet } from 'react-native';
import { getWidthDp, getFontDp, getHeightDp } from '@size';
import { colors } from '@config';
import { DynamicStyleSheet, useDynamicValue } from 'react-native-dynamic';

const DividerCom = ({ title, ps }) => {
  const styles = useDynamicValue(dyss);
  return <View style={styles.title}>
    <Divider
      width={getWidthDp(5)}
      orientation="horizontal"
      subHeader={title}
      subHeaderStyle={styles.subHeaderStyle}
    />
    {
      ps ? (<Text style={styles.ps}>
        {ps}
      </Text>) : null
    }

  </View>
}

export default DividerCom;

const dyss = new DynamicStyleSheet({
  title: {
    flexDirection: "row",
    marginTop: getHeightDp(40),
    marginBottom: getHeightDp(30),
    paddingLeft: getWidthDp(40),
  },
  ps: {
    color: colors.grey300,
    fontSize: getFontDp(24),
    alignSelf: 'center',
    marginLeft: getWidthDp(10)
  },
  subHeaderStyle: {
    color: colors.grey1,
    fontSize: getFontDp(40),
    fontWeight: 'bold',
  }
});