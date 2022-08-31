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
import Icon from 'react-native-vector-icons/Ionicons';

function* sortFun() {
  while (true) {
    yield 'DESC'
    yield 'ASC'
    // yield undefined
  }
}

let execFun = sortFun()

const HeaderTitleRadio = ({
  data = [],
  closeModal,
  setState,
  state,
  filterNum,
  isOpen,
  handleClickMenu,
  sorteItem,
  setSorteItem = undefined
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
      {data.map(({ name, id, isSort = false, sortField = undefined }) => {

        if (isSort) {
          return (
            <TouchableOpacity
              key={id + 'radio'}
              onPress={() => {
                closeModal()
                setState(id)
                if (sortField !== sorteItem.sortField) {
                  execFun = sortFun();
                }
                setSorteItem({
                  sortField: sortField,
                  sortType: execFun.next().value
                })
              }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text
                  style={[{},
                  sorteItem.sortField === sortField && sorteItem.sortType ? {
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

                <View style={{ justifyContent: 'center', marginLeft: getWidthDp(5) }}>
                  <Icon
                    style={{ marginTop: getHeightDp(2) }}
                    // style={{ height: getFontDp(20) }}
                    name='caret-up-outline'
                    size={getFontDp(20)}
                    color={sorteItem.sortField === sortField && sorteItem.sortType === 'ASC' ? colors.feishu7 : isDarkMode ? colors.pwhite : colors.grey500}
                  />
                  <Icon
                    style={{ marginTop: -getHeightDp(2) }}
                    name='caret-down-outline'
                    size={getFontDp(20)}
                    color={sorteItem.sortField === sortField && sorteItem.sortType === 'DESC' ? colors.feishu7 : isDarkMode ? colors.pwhite : colors.grey500}
                  />
                </View>

              </View>
            </TouchableOpacity>
          )
        }

        return (
          <TouchableOpacity key={id + 'radio'} onPress={() => {
            closeModal()
            setState(id)
            setSorteItem && setSorteItem({
              sortField: undefined,
              sortType: undefined
            })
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
        )
      })}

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