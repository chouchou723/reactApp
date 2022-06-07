
import React from 'react';
import {
  View,
  TouchableOpacity
} from 'react-native';
import { Text } from 'react-native-elements';
import { hdp } from '../../size';
import RNCascader from '../components/RNCascader';
import Left from '../components/CommonHeader/left'
import Right from '../components/CommonHeader/right'
import commonSty from '../config/commonSty';
export default ({
  title,
  name1,
  name2,
  name3,
  isOpen1,
  isOpen2,
  isOpen3,
  isOpen4,
  handleClickMenu1,
  handleClickMenu2,
  handleClickMenu3,
  handleClickMenu4,
  pathName,
  from,
  state,
  setState,
  closeModal,
  filterNum,
  HeaderTitleProps
}) => {

  return (
    <View style={{
      // flexDirection: 'column',
      // height: '100%',
    }}>
      <View
        style={{
          width: '100%',
          marginTop: 5,
        }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            width: '100%',
            alignItems: 'center',
          }}>
          <Left title={title} />
          <Right pathName={pathName} from={from} />
        </View>

      </View>
      <View
        style={{
          width: '95%',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: 18,
          marginBottom: 10,
          alignSelf: 'center',
        }}
      >

        {/* {name1 ?
          <RNCascader
            name={name1}
            isOpen={isOpen1}
            handleClickMenu={handleClickMenu1}
          /> : null}

        {name2 ? <RNCascader
          name={name2}
          isOpen={isOpen2}
          handleClickMenu={handleClickMenu2}
        />
          : null}

        {name3 ? <RNCascader
          name={name3}
          isOpen={isOpen3}
          handleClickMenu={handleClickMenu3}
        /> : null} */}

        {/* {title === '告警' ?
          <>

            {[
              { name: '待处理', id: 'untreated' },
              { name: '已处理', id: 'processed' },
              { name: '已屏蔽', id: 'masked' }
            ].map(({ name, id }) =>
              <TouchableOpacity key={id} onPress={() => {
                closeModal()
                if (id === state) {
                  setState(null)
                } else {
                  setState(id)
                }
              }}>
                <View>
                  <Text
                    style={[state === id ? commonSty.selectFilterText : commonSty.noselectFilterText]}>
                    {name}
                  </Text>
                </View>
              </TouchableOpacity>
            )}


            <RNCascader
              filterNum={filterNum}
              name={'筛选'}
              isOpen={isOpen4}
              handleClickMenu={handleClickMenu4}
            />

          </> : null
        } */}
        {HeaderTitleProps}

      </View>
    </View >

  )
}