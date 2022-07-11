import { FlatList, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import React, { useRef } from 'react';
import { useDarkMode } from 'react-native-dynamic';
import { colors } from '@/config';

export default function LockTableView(props) {


    const border_width = Platform.OS === 'ios' ? StyleSheet.hairlineWidth : StyleSheet.hairlineWidth * 2;
    let columnMaxWidth = [];
    let firstColumnData = [];
    //计算每列最大宽度、分割数据
    let scale = props.textSize;
    props.titleData.map((value, i) => {
        if (value.length * scale < props.cellMaxWidth) {
            columnMaxWidth[i] = value.length * scale;
        }
        else {
            columnMaxWidth[i] = props.cellMaxWidth;
        }
    });
    props.tableData.map((item, i) => {
        Object.values(item).map((value, j) => {
            if (j == 0 && props.isLockTable) {
                firstColumnData.push(value);
            }
            if (columnMaxWidth[j] < value.length * scale) {
                if (value.length * scale < props.cellMaxWidth) {
                    columnMaxWidth[j] = value.length * scale;
                }
                else {
                    columnMaxWidth[j] = props.cellMaxWidth;
                }
            }
        });
        if (props.isLockTable) {
            //删除对象第一个属性数据
            delete item[Object.keys(item)[0]];
        }
    });

    function renderRowCell(rowData, index) {
        let childrenViews = [];
        Object.values(rowData).map((item, i) => {
            childrenViews.push(<Text
                key={i + 'ltbk'}
                style={{
                    fontSize: props.textSize,
                    color: props.textColor,
                    width: props.isLockTable ? columnMaxWidth[i + 1] + props.textSize : columnMaxWidth[i] + props.textSize,
                    textAlign: 'center',
                    // textAlignVertical: 'center',
                    borderWidth: border_width,
                    borderColor: '#e7e7e7',
                    height: props.cellHeight,
                    lineHeight: props.cellHeight,
                    backgroundColor: !props.isLockTable && i === 0 ? props.firstColumnBackGroundColor : 'transparent',
                }}>
                {item}
            </Text>);
        });
        return <View style={{
            flexDirection: 'row',
            alignItems: 'center',
        }}>{childrenViews}</View>;
    }

    function renderFirstRowCell(rowData) {
        let childrenViews = [];
        rowData.map((item, i) => {
            childrenViews.push(<Text
                key={i + 'ltbkft'}
                style={{
                    fontSize: props.textSize,
                    color: props.tableHeadTextColor,
                    width: props.isLockTable ? columnMaxWidth[i + 1] + props.textSize : columnMaxWidth[i] + props.textSize,
                    height: props.cellHeight,
                    textAlign: 'center',
                    // textAlignVertical: 'center',
                    lineHeight: props.cellHeight,
                    borderWidth: border_width,
                    borderColor: '#e7e7e7',
                    backgroundColor: props.isLockTable ? 'transparent' : props.firstRowBackGroundColor,
                }}>
                {item}
            </Text>);
        });
        return <View style={{ flexDirection: 'row', alignItems: 'center' }}>{childrenViews}</View>;
    }

    function renderHeaderView() {
        console.log('renderHeaderView===============')
        let first = props.titleData.shift();
        return (<View style={{ flexDirection: 'row', backgroundColor: props.firstRowBackGroundColor }}>
            <View style={{
                width: columnMaxWidth[0] + props.textSize,
                height: props.cellHeight,
                borderWidth: border_width,
                borderColor: '#e7e7e7',
                justifyContent: 'center',
                alignItems: 'center',
            }}>
                <Text style={{
                    fontSize: props.textSize,
                    color: props.tableHeadTextColor,
                    textAlign: 'center',
                    textAlignVertical: 'center',
                }}>
                    {first}
                </Text>
            </View>
            <ScrollView
                ref={headScrollView}
                style={{ borderRightWidth: border_width, borderColor: '#e7e7e7' }}

                // removeClippedSubviews={true}
                showsHorizontalScrollIndicator={false}
                showsVerticalScrollIndicator={false}
                bounces={false} scrollEnabled={false}
                keyboardShouldPersistTaps={'handled'}
                horizontal={true}


            >
                {renderFirstRowCell(props.titleData)}
            </ScrollView>
        </View>);
    }

    function renderFirstCell(rowData, index) {
        return (<View style={{
            alignItems: 'center',
            justifyContent: 'center',
            borderColor: '#e7e7e7',
            height: props.cellHeight,
            borderWidth: border_width,
        }}>
            <Text style={{
                fontSize: props.textSize,
                color: props.textColor,
                textAlign: 'center',
                textAlignVertical: 'center',
            }}>
                {rowData}
            </Text>
        </View>);
    }
    let lockList = useRef(null);
    let headScrollView = useRef(null);

    function renderLockTable() {
        const isDarkMode = useDarkMode()
        return (<View
            style={{
                flex: 1,
                backgroundColor: isDarkMode ? colors.dkGreyBg : colors.bgtest
            }}>
            {renderHeaderView()}
            <View style={{ flex: 1, flexDirection: 'row' }}>

                <View style={{ width: columnMaxWidth[0] + props.textSize }}>
                    <FlatList ref={lockList} contentContainerStyle={{
                        backgroundColor: props.firstColumnBackGroundColor,
                    }} scrollEnabled={false} data={firstColumnData} showsHorizontalScrollIndicator={false} showsVerticalScrollIndicator={false} renderItem={rowData => {
                        return renderFirstCell(rowData.item, rowData.index);
                    }} />
                </View>

                <ScrollView style={{
                    borderRightWidth: border_width,
                    borderColor: isDarkMode ? colors.dkGreyBg : colors.bgtest
                    //  borderColor: '#e7e7e7' 
                }} horizontal={true} bounces={false} onScroll={event => {
                    headScrollView.current.scrollTo({ x: event.nativeEvent.contentOffset.x });
                }} keyboardShouldPersistTaps={'handled'}>
                    <FlatList data={props.tableData} showsHorizontalScrollIndicator={false} showsVerticalScrollIndicator={false} onScroll={event => {
                        lockList.current.scrollToOffset({
                            animated: false,
                            offset: event.nativeEvent.contentOffset.y,
                        });
                    }} renderItem={rowData => {
                        return renderRowCell(rowData.item, rowData.index);
                    }} />
                </ScrollView>
            </View>
        </View>);
    }

    function renderUnLockTable() {
        return (<View style={{ flex: 1, backgroundColor: '#fff' }}>
            <ScrollView style={{ borderRightWidth: border_width, borderColor: '#e7e7e7' }} horizontal={true} bounces={false} keyboardShouldPersistTaps={'handled'}>
                <FlatList data={props.tableData} showsHorizontalScrollIndicator={false} showsVerticalScrollIndicator={false} ListHeaderComponent={renderFirstRowCell(props.titleData)} renderItem={rowData => {
                    return renderRowCell(rowData.item, rowData.index);
                }} />
            </ScrollView>
        </View>);
    }
    return props.isLockTable ? renderLockTable() : renderUnLockTable();
}
LockTableView.defaultProps = {
    isLockTable: false,
    textSize: 15,
    textColor: '#666',
    tableHeadTextColor: '#666',
    cellMaxWidth: 150,
    cellHeight: 35,
    firstRowBackGroundColor: '#F0F9FF',
    firstColumnBackGroundColor: '#FFF9F7',
};
const styles = StyleSheet.create({});
