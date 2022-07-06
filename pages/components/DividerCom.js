import React from 'react';
import { Divider, Text } from 'react-native-elements';
import { View, StyleSheet } from 'react-native';
import { getWidthDp, getFontDp, getHeightDp } from '@size';
import { colors } from '@config';
import { useDarkMode } from 'react-native-dynamic';

const DividerCom = ({ title, ps }) => {
  const isDarkMode = useDarkMode()
  return <View style={styles.title} key={isDarkMode + title}>
    <Divider
      width={getWidthDp(5)}
      orientation="horizontal"
      subHeader={title}
      subHeaderStyle={[styles.subHeaderStyle, { color: isDarkMode ? colors.pwhite : colors.grey1, }]}
    />
    {
      ps ? (<Text style={[styles.ps, { color: isDarkMode ? colors.pwhite : colors.grey1, }]}>
        {ps}
      </Text>) : null
    }

  </View>
}

export default DividerCom;

const styles = StyleSheet.create({
  title: {
    flexDirection: "row",
    marginTop: getHeightDp(40),
    marginBottom: getHeightDp(30),
    paddingLeft: getWidthDp(40),
  },
  ps: {

    fontSize: getFontDp(24),
    alignSelf: 'center',
    marginLeft: getWidthDp(10)
  },
  subHeaderStyle: {

    fontSize: getFontDp(40),
    fontWeight: 'bold',
  }
});