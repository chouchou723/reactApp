import React, { useState } from 'react';
import {
  View,
  TouchableHighlight,
  Platform
} from 'react-native';
import {
  Text
} from '@rneui/themed';
import { useNavigation } from '@react-navigation/native';
import { getWidthDp, getHeightDp, getFontDp } from '@size';
import { useDarkMode } from 'react-native-dynamic';

import colors from '../config/colors';

const borderRadiusValue = 20

const useCapsuleButton = (data = [], navigation) => {
  // const navigation = useNavigation();
  const [sindex, setSindex] = useState(0)
  const isDarkMode = useDarkMode()

  const left = {
    borderTopLeftRadius: borderRadiusValue,
    borderBottomLeftRadius: borderRadiusValue,
  }
  const middle = {
    // borderTopLeftRadius: borderRadiusValue,
    // borderBottomLeftRadius: borderRadiusValue,
  }
  const right = {
    borderTopRightRadius: borderRadiusValue,
    borderBottomRightRadius: borderRadiusValue,
  }
  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerStyle: {
        elevation: 0, // remove shadow on Android
        shadowOpacity: 0, // remove shadow on iOS
        borderBottomWidth: 0,


      },
      headerTitle: () =>
        <View
          style={[{
            width: '90%',
            justifyContent:'center'
            // height: getHeightDp(60)
          },
          global.os == "ios" ? { marginBottom: getHeightDp(30) } : {}]}>
          <View style={{
            flexDirection: 'row',
            borderRadius: borderRadiusValue,
            alignSelf: 'center',
            paddingBottom: 0.5,
            borderColor: colors.grey5,
            borderWidth: 0.5,
            marginLeft:'-20%'
          }}>
            {
              data.map((name, index) =>
                <TouchableHighlight onPress={() => setSindex(index)} key={'assetDetail' + index}
                  style={{
                    borderTopLeftRadius: index === 0 ? 20 : 0, borderBottomLeftRadius: index === 0 ? 20 : 0,
                    borderTopRightRadius: index === 2 ? 20 : 0, borderBottomRightRadius: index === 2 ? 20 : 0
                  }}
                >
                  <View style={[{
                    width: getWidthDp(160),
                    height: getHeightDp(60),
                    justifyContent: 'center',
                    alignItems: 'center',
                    backgroundColor: sindex === index ? colors.primary2 : isDarkMode ? colors.dkGreyBgno : colors.pwhite,
                  }, index === 0 ? left : index === 2 ? right : '',
                  ]}>
                    <Text style={[{ color: sindex === index ? colors.pwhite : colors.primary2 },
                    { fontSize: getFontDp(25) }]}>{name}</Text>
                  </View>
                </TouchableHighlight>
              )
            }
          </View >
        </View >
    });
  }, [sindex, isDarkMode]);

  return sindex
}

export default useCapsuleButton