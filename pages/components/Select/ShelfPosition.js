import React from 'react';
import {
    View,
    StyleSheet,
} from 'react-native';
import { Text } from '@rneui/themed';
import Icon from 'react-native-vector-icons/Ionicons';
import { colors } from '@config'
import { getWidthDp, getHeightDp, getFontDp } from '@size'
import { AnimatedBaseView } from '@components/Animated';
import { useDarkMode } from 'react-native-dynamic';

const ShelfPosition = ({ locationRef, options = [], isOpen }) => {

    const isDarkMode = useDarkMode()

    return (
        <>
            <View style={styles.dcView}>
                <Text style={[styles.title, { color: isDarkMode ? colors.pwhite : colors.pblack }]}>上架位置</Text>
                <Icon
                    style={{ color: isDarkMode ? colors.pwhite : colors.pblack }}
                    onPress={() => {
                        locationRef.current.handleClearState()
                    }}
                    size={getFontDp(35)}
                    name="trash-outline"
                />
            </View>

            <View style={[styles.dcSelectView, { borderColor: isDarkMode ? colors.greysearch : colors.blue100, }]}>
                <AnimatedBaseView
                    screenStyle={true}
                    ref={locationRef}
                    isOpen={isOpen}
                    selectColor={''}
                    options={options}
                    labelWidth1='33%'
                    labelWidth2='33%'
                    labelWidth3='34%'
                    labelSty={{
                        alignItems: 'flex-start',
                        paddingLeft: getWidthDp(60),
                    }}
                />
            </View>
        </>
    )
}

export default ShelfPosition

const styles = StyleSheet.create({
    title: {
        fontSize: getFontDp(32),
    },
    dcView: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: getHeightDp(30),
        paddingRight: getWidthDp(10),
    },
    dcSelectView: {
        flexDirection: 'row',
        marginTop: getHeightDp(15),
        borderWidth: 1,
    },
})