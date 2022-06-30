import React from 'react';
import { Text } from 'react-native-elements';
import {
  View,
  StyleSheet,
} from 'react-native';
import { colors } from '@config';
import { getHeightDp,getFontDp,getWidthDp } from '@size';
import LockTableView from 'react-native-locktable';
import { Empty } from '@/components';

export default ({ data = [],tabtype='' }) => {
    let datac = [];
    switch (tabtype) {
        case 'server2'://cpu
            datac = data.map(({ name, serialNumber, manufacturer, model, frequencyMHz, totalCores,totalThreads }, index) => {
                return [
                    name, serialNumber, manufacturer, model, frequencyMHz, totalCores,totalThreads
                ]
            })
           return  <LockTableView
           isLockTable={true}
           firstRowBackGroundColor={colors.grey50}
           firstColumnBackGroundColor={colors.blue100}
           tableData={datac}
           textSize={getFontDp(26)}
           titleData={[
            '名称',
            '序列号',
            '厂商',
            '型号',
            '主频(MHz)',
            '总核数',
            '总线程数'
          ]}
         /> ;
            case 'server3'://内存
                datac = data.map(({ name, serialNumber, manufacturer, productName, memoryDeviceType, operatingSpeedMhz,capacityMiB }, index) => {
                    return [
                        name,
                        serialNumber, manufacturer, productName, memoryDeviceType, operatingSpeedMhz,capacityMiB
                        //monitState === 0 ? '未启用' : '已启用'
                    ]
                })
                return <LockTableView
           isLockTable={true}
           firstRowBackGroundColor={colors.grey50}
           firstColumnBackGroundColor={colors.blue100}
           tableData={datac}
           textSize={getFontDp(26)}
           titleData={[
            '名称',
            '序列号',
            '厂商',
            '型号',
            '类型',
            '主频(MHz)',
            '容量(GB)',
          ]}
         />;
                case 'server4'://硬盘
                datac = data.map(({ name, serialNumber, manufacturer, model, capacityBytes, capableSpeedGbs,revision }, index) => {
                    return [
                        name,
                        serialNumber, manufacturer, model, capacityBytes, capableSpeedGbs,revision
                        //monitState === 0 ? '未启用' : '已启用'
                    ]
                })
                return <LockTableView
           isLockTable={true}
           firstRowBackGroundColor={colors.grey50}
           firstColumnBackGroundColor={colors.blue100}
           tableData={datac}
           textSize={getFontDp(26)}
           titleData={[
            '名称',
            '序列号',
            '厂商',
            '型号',
            '容量(GB)',
            '最大速率(Gbs)',
            '固件版本'
          ]}
         />;
                case 'server5'://网卡
                datac = data.map(({ name, serialNumber,networkTechnology, manufacturer, model, cardManufacturer, cardModel,networkPortCount,position }, index) => {
                    return [
                        name,
                        serialNumber,networkTechnology, manufacturer, model, cardManufacturer, cardModel,networkPortCount,
                       (/.*\[.*\]/.test(position)&&Array.isArray(JSON.parse(position))?JSON.parse(position)[0].Info:position)
                        //monitState === 0 ? '未启用' : '已启用'
                    ]
                })
                return <LockTableView
           isLockTable={true}
           firstRowBackGroundColor={colors.grey50}
           firstColumnBackGroundColor={colors.blue100}
           tableData={datac}
           textSize={getFontDp(26)}
           titleData={[
            '适配器名称',
            '序列号',
            '网络协议',
            '芯片厂商',
            '芯片型号',
            '厂商',
            '型号',
            '端口数',
            '位置',
          ]}
         />;
                case 'server6'://dianyuan
                datac = data.map(({ name, serialNumber, manufacturer, model, powerSupplyType, powerCapacityWatts,firmwareVersion,partNumber }, index) => {
                    return [
                        name,
                        serialNumber, manufacturer, model, powerSupplyType, powerCapacityWatts,firmwareVersion,partNumber
                        //monitState === 0 ? '未启用' : '已启用'
                    ]
                })
                return <LockTableView
           isLockTable={true}
           firstRowBackGroundColor={colors.grey50}
           firstColumnBackGroundColor={colors.blue100}
           tableData={datac}
           textSize={getFontDp(26)}
           titleData={[
            '名称',
        '序列号',
        '厂商',
        '型号',
        '供电类型',
        '额定功率(W)',
        '固件版本',
        '部件号',
          ]}
         />;
                case 'server7'://fans
                datac = data.map(({ name, partNumber }, index) => {
                    return [
                        name,
                        partNumber
                        //monitState === 0 ? '未启用' : '已启用'
                    ]
                })
                return <LockTableView
           isLockTable={true}
           firstRowBackGroundColor={colors.grey50}
           firstColumnBackGroundColor={colors.blue100}
           tableData={datac}
           textSize={getFontDp(26)}
           titleData={[
            '名称',
            '部件号',
          ]}
         />;
                case 'server8'://pcie
                datac = data.map(({ name, serialNumber, manufacturer, model, functionType, description,position }, index) => {
                    return [
                        name,
                        serialNumber, manufacturer, model, functionType, description,position
                        //monitState === 0 ? '未启用' : '已启用'
                    ]
                })
                return <LockTableView
           isLockTable={true}
           firstRowBackGroundColor={colors.grey50}
           firstColumnBackGroundColor={colors.blue100}
           tableData={datac}
           textSize={getFontDp(26)}
           titleData={[
            '名称',
            '序列号',
            '厂商',
            '型号',
            '类型',
            '产品描述',
            '位置'
          ]}
         />;
                case 'server9'://raid
                datac = data.map(({ name, serialNumber, manufacturer, model, speedGbps, supportedRAIDLevels,firmwareVersion }, index) => {
                    return [
                        name,
                        serialNumber, manufacturer, model, speedGbps, supportedRAIDLevels,firmwareVersion
                        //monitState === 0 ? '未启用' : '已启用'
                    ]
                })
                return <LockTableView
           isLockTable={true}
           firstRowBackGroundColor={colors.grey50}
           firstColumnBackGroundColor={colors.blue100}
           tableData={datac}
           textSize={getFontDp(26)}
           titleData={[
            '名称',
            '序列号',
            '厂商',
            '型号',
            '接口速率(Gbps)',
            '支持RAID级别',
            '固件版本'
          ]}
         />;
                case 'server10'://other
                datac = data.map(({ name, serialNumber, manufacturer, deviceType, productName, description,cpldVersion,pcbVersion,partNumber,firmwareVersion,location }, index) => {
                    return [
                        name,
                        serialNumber, manufacturer, deviceType, productName, description,cpldVersion,pcbVersion,partNumber,firmwareVersion,location
                        //monitState === 0 ? '未启用' : '已启用'
                    ]
                })
                return <LockTableView
           isLockTable={true}
           firstRowBackGroundColor={colors.grey50}
           firstColumnBackGroundColor={colors.blue100}
           tableData={datac}
           textSize={getFontDp(26)}
           titleData={[
            '名称',
            '序列号',
            '厂商',
            '产品类型',
            '产品名称',
            '产品描述',
            'CPLD版本',
            'PCB版本',
            '部件号',
            '固件版本',
            '位置',
          ]}
         />;
         case 'netDevice1'://网络端口
         datac = data.map(({ name, mac, speed, typeDesc }, index) => {
             return [
                 name,
                 mac, speed? (speed/1000000)+ ' ' + 'Mbps':0, typeDesc,
                 //monitState === 0 ? '未启用' : '已启用'
             ]
         })
         return <LockTableView
    isLockTable={true}
    firstRowBackGroundColor={colors.grey50}
    firstColumnBackGroundColor={colors.blue100}
    tableData={datac}
    textSize={getFontDp(26)}
    titleData={[
     '名称',
     'MAC地址',
     '速率',
     '端口类型',
   ]}
  />;
  case 'storage2'://机框
  datac = data.map(({ name, serialNumber, logicType, model, macAddress }, index) => {
      return [
          name,
          serialNumber, logicType, model, macAddress,
          //monitState === 0 ? '未启用' : '已启用'
      ]
  })
  return <LockTableView
isLockTable={true}
firstRowBackGroundColor={colors.grey50}
firstColumnBackGroundColor={colors.blue100}
tableData={datac}
textSize={getFontDp(26)}
titleData={[
'名称',
'序列号',
'类型',
'型号',
'MAC地址',
]}
/>;
 case 'storage3'://控制器
 datac = data.map(({ name, runMode, cpuInfo, memorySize, biosver, bmcver,softver}, index) => {
     return [
         name,
         runMode, cpuInfo, memorySize, biosver, bmcver,softver
         //monitState === 0 ? '未启用' : '已启用'
     ]
 })
 return <LockTableView
isLockTable={true}
firstRowBackGroundColor={colors.grey50}
firstColumnBackGroundColor={colors.blue100}
tableData={datac}
textSize={getFontDp(26)}
titleData={[
'名称',
'运行模式',
'CPU',
'Cache大小',
'BIOS版本',
'BMC版本',
'固件版本',
]}
/>;
 case 'storage4'://硬盘
 datac = data.map(({ name, serialNumber, manufacturer, model, diskType, sectors,firmwarever, }, index) => {
     return [
         name,
         serialNumber, manufacturer, model, diskType, sectors,firmwarever
         //monitState === 0 ? '未启用' : '已启用'
     ]
 })
 return <LockTableView
isLockTable={true}
firstRowBackGroundColor={colors.grey50}
firstColumnBackGroundColor={colors.blue100}
tableData={datac}
textSize={getFontDp(26)}
titleData={[
'名称',
'序列号',
'厂商',
'型号',
'硬盘类型',
'容量',
'固件版本',
]}
/>;
 case 'storage5'://电源
 datac = data.map(({ name, serialNumber, manufacturer, model, powerType, powerCapacityWatts,version }, index) => {
     return [
         name,
         serialNumber, manufacturer, model, powerType, powerCapacityWatts,version
         //monitState === 0 ? '未启用' : '已启用'
     ]
 })
 return <LockTableView
isLockTable={true}
firstRowBackGroundColor={colors.grey50}
firstColumnBackGroundColor={colors.blue100}
tableData={datac}
textSize={getFontDp(26)}
titleData={[
'名称',
'序列号',
'厂商',
'型号',
'电源类型',
'额定功率(W)',
'固件版本',
]}
/>;
 case 'storage6'://风扇
 datac = data.map(({ name, location }, index) => {
     return [
         name,
         location,
         //monitState === 0 ? '未启用' : '已启用'
     ]
 })
 return <LockTableView
isLockTable={true}
firstRowBackGroundColor={colors.grey50}
firstColumnBackGroundColor={colors.blue100}
tableData={datac}
textSize={getFontDp(26)}
titleData={[
'名称',
'位置',
]}
/>;
 case 'storage7'://BBU
 datac = data.map(({ name, manufacturedDate, firmwarever, location }, index) => {
     return [
         name,
         manufacturedDate, firmwarever, location, 
         //monitState === 0 ? '未启用' : '已启用'
     ]
 })
 return <LockTableView
isLockTable={true}
firstRowBackGroundColor={colors.grey50}
firstColumnBackGroundColor={colors.blue100}
tableData={datac}
textSize={getFontDp(26)}
titleData={[
'名称',
'出厂日期',
'固件版本',
'位置',
]}
/>;
        default:
            return <Empty isBottom={false} />
    }
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    margin: getHeightDp(30),
    borderRadius: 10
  }
})