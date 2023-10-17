import React from 'react';
import { colors } from '@config';
import { getHeightDp, getFontDp, getWidthDp } from '@size';
import LockTableView from './LockRenderTable';
import { useDarkMode } from 'react-native-dynamic';

import { Empty } from '@/components';
const titles = {
    serverA: {
        label: [
            '名称',
            '序列号',
            '厂商',
            '产品名',
            '型号',
            '固件版本',
            'MAC地址',
            '硬件版本',
            '生产日期'
        ], props: ['name', 'serialNumber', 'manufacturer', 'productName', 'model','firmwareVersion', 'macAddress', 'hardwareVersion','productionDate']
    }, serverB: {
        label: [
            '名称',
            '序列号',
            '厂商',
            '产品名',
            '型号',
            '固件版本',
            '硬件版本',
            'BIOS版本'
        ], props: ['name', 'serialNumber', 'manufacturer', 'productName','model', 'firmwareVersion', 'hardwareVersion', 'biosVersion']
    }, serverBcpu: {
        label: [
            '所属刀片',
            '名称',
            '厂商',
            '型号',
            '主频(MHz)'
        ], props: ['belong','name',  'manufacturer','model', 'frequencyMHz']
    }, serverBmem: {
        label: [
            '所属刀片',
            '名称',
            '类型',
            '容量(MB)',
            '主频(MHz)'
        ], props: ['belong','name', 'memoryDeviceType', 'capacityMiB','operatingSpeedMhz']
    },
    
    serverC: {
        label: [
            '名称',
            '序列号',
            '厂商',
            '产品名',
            '型号',
            'MAC',
            '固件版本',
            '硬件版本',
            '生产日期'
        ], props: ['name', 'serialNumber', 'manufacturer','productName', 'model', 'macAddress', 'firmwareVersion', 'hardwareVersion','productionDate']
    },server2: {
        label: [
            '名称',
            '序列号',
            '厂商',
            '型号',
            '主频(MHz)',
            '总核数',
            '总线程数'
        ], props: ['name', 'serialNumber', 'manufacturer', 'model', 'frequencyMHz', 'totalCores', 'totalThreads']
    },
    server3: {
        label: [
            '名称',
            '序列号',
            '厂商',
            '型号',
            '类型',
            '主频(MHz)',
            '容量(GB)',
        ], props: ['name', 'serialNumber', 'manufacturer', 'productName', 'memoryDeviceType', 'operatingSpeedMhz', 'capacityMiB']
    },
    server4: {
        label: [
            '名称',
            '序列号',
            '厂商',
            '型号',
            '容量(GB)',
            '最大速率(Gbs)',
            '固件版本'
        ], props: ['name',
            'serialNumber', 'manufacturer', 'model', 'capacityBytes', 'capableSpeedGbs', 'revision']
    },
    server5: {
        label: [
            '适配器名称',
            '序列号',
            '网络协议',
            '芯片厂商',
            '芯片型号',
            '厂商',
            '型号',
            '端口数',
            '位置',
        ], props: ['name', 'serialNumber', 'networkTechnology', 'manufacturer', 'model', 'cardManufacturer', 'cardModel', 'networkPortCount', 'position']
    },
    serverNet: {
        label: [
            '所属网卡',
            '端口号',
            '端口类型',
            'MAC地址',
            '速率(Gbps)'
        ], props: ['belong', 'physicalPortNumber', 'portType', 'wwpn', 'linkSpeedGbps']
    },
    server6: {
        label: [
            '名称',
            '序列号',
            '厂商',
            '型号',
            '供电类型',
            '额定功率(W)',
            '固件版本',
            '部件号',
        ], props: ['name',
            'serialNumber', 'manufacturer', 'model', 'powerSupplyType', 'powerCapacityWatts', 'firmwareVersion', 'partNumber']
    },
    server7: {
        label: [
            '名称',
            '部件号',
        ], props: ['name',
            'partNumber']
    },
    server8: {
        label: [
            '名称',
            '序列号',
            '厂商',
            '型号',
            '类型',
            '产品描述',
            '位置'
        ], props: ['name',
            'serialNumber', 'manufacturer', 'model', 'functionType', 'description', 'position']
    },
    server9: {
        label: [
            '名称',
            '序列号',
            '厂商',
            '型号',
            '接口速率(Gbps)',
            '支持RAID级别',
            '固件版本'
        ], props: ['name',
            'serialNumber', 'manufacturer', 'model', 'speedGbps', 'supportedRAIDLevels', 'firmwareVersion']
    },
    server10: {
        label: [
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
        ], props: ['name',
            'serialNumber', 'manufacturer', 'deviceType', 'productName', 'description', 'cpldVersion', 'pcbVersion', 'partNumber', 'firmwareVersion', 'location']
    },
    netDevice1: {
        label: [
            '名称',
            'MAC地址',
            '速率',
            '端口类型',
        ], props: ['name', 'mac', 'speed', 'typeDesc']
    },
    storage2: {
        label: [
            '名称',
            '序列号',
            '类型',
            '型号',
            'MAC地址',
        ], props: ['name',
            'serialNumber', 'logicType', 'model', 'macAddress',]
    },
    storage3: {
        label: [
            '名称',
            '运行模式',
            'CPU',
            'Cache大小',
            'BIOS版本',
            'BMC版本',
            '固件版本',
        ], props: ['name',
            'runMode', 'cpuInfo', 'memorySize', 'biosver', 'bmcver', 'softver']
    },
    storage4: {
        label: [
            '名称',
            '序列号',
            '厂商',
            '型号',
            '硬盘类型',
            '容量',
            '固件版本',
        ], props: ['name',
            'serialNumber', 'manufacturer', 'model', 'diskType', 'sectors', 'firmwarever']
    },
    storage5: {
        label: [
            '名称',
            '序列号',
            '厂商',
            '型号',
            '电源类型',
            '额定功率(W)',
            '固件版本',
        ], props: ['name',
            'serialNumber', 'manufacturer', 'model', 'powerType', 'powerCapacityWatts', 'version']
    },
    storage6: {
        label: [
            '名称',
            '位置',
        ], props: ['name',
            'location',]
    },
    storage7: {
        label: [
            '名称',
            '出厂日期',
            '固件版本',
            '位置',
        ], props: ['name',
            'manufacturedDate', 'firmwarever', 'location',]
    }

}
export default ({ data = [], tabtype = '' }) => {
    // let datac = [];
    const isDarkMode = useDarkMode()
    const title = titles[tabtype].label;
    const curProps = titles[tabtype].props;
    const datac = data.map(item => {
        let c = curProps.map(im => {
            let nowv = item[im];
            if (tabtype === 'server5' && im === 'position') {
                nowv = (/.*\[.*\]/.test(nowv) && Array.isArray(JSON.parse(nowv)) ? JSON.parse(nowv)[0].Info : nowv)
            } else if (tabtype === 'netDevice1' && im === 'speed') {
                nowv = nowv ? (nowv / 1000000) + ' ' + 'Mbps' : 0
            }
            return nowv||'-'
        });
        return [...c]
    })
    console.log(datac, 'fefee')
    if (datac.length !== 0) {
        return (
            <LockTableView
                isLockTable={true}
                textColor={isDarkMode ? colors.grey3 : colors.grey200}
                firstRowBackGroundColor={isDarkMode ? colors.dkGreyBg : colors.grey50}
                firstColumnBackGroundColor={isDarkMode ? colors.dkGreyBg : colors.blue100}
                tableHeadTextColor={isDarkMode ? colors.pwhite : colors.grey500}
                tableData={[...datac]}
                textSize={getFontDp(26)}
                titleData={[...title]}
            />
        )

    }
    return <Empty isBottom={false} />
}
