import React from 'react';
import {
  View,
  TouchableOpacity
} from 'react-native';
import { Text } from '@rneui/themed';
import { colors, commonSty } from '@config';
import RNCascader from '@components/Select/RNCascader';
import { useDarkMode } from 'react-native-dynamic';
import { getFontDp, getHeightDp, getWidthDp } from "@size"

const HeaderTitleRadio = ({
  data = [],
  closeModal,
  setState,
  state,
  filterNum,
  isOpen,
  handleClickMenu
}) => {
  const isDarkMode = useDarkMode()

  return (
    <View style={{
      width: '100%',
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingTop: getHeightDp(15),
      paddingBottom: getHeightDp(15),
      backgroundColor: isDarkMode ? colors.greyheader : colors.pwhite,
      paddingLeft: getWidthDp(40),
      paddingRight: getWidthDp(40),
      zIndex: 999
    }}>
      {data.map(({ name, id }) =>
        <TouchableOpacity key={id + 'radio'} onPress={() => {
          closeModal()
          setState(id)
        }}>
          <View>
            <Text
              style={[
                state === id ? {
                  color: colors.feishu7,
                  fontWeight: 'bold',
                  fontSize: getFontDp(32)
                } : {
                  color: isDarkMode ? colors.pwhite : colors.pblack,
                  fontSize: getFontDp(32)
                }
              ]}>
              {name}
            </Text>
          </View>
        </TouchableOpacity>
      )}

      <RNCascader
        filterNum={filterNum}
        name='筛选'
        isOpen={isOpen}
        handleClickMenu={handleClickMenu}
      />

    </View>
  )
}

export default HeaderTitleRadio