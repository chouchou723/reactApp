import React from 'react';
import { TabNavigator, DetailRenderItem } from '@components/RenderItems';
import moment from 'moment';
import { colors } from '@config';
const Details = ({ info = {} }) => {

  const {
    manufacturer,
    deviceName,
    ip,
    serialNum,
    joinDeviceType,
    deviceUNumber,
    deviceWeight,
    deviceRatedPower,
    productionDate,
    tag,
    usefulLife,
    description,
    joinBussiness,
    chargePerson
  } = info
  let usedTime='还未使用'
    const getUseTime=(v)=> {
        if (v) {
            if (new Date(v) > new Date()) {
                usedTime = '还未使用'
                return
            }
            // return
            let time = getNewDiff(v,moment(new Date()).format("YYYY-MM-DD"));
            let y = time.y ? time.y + '年' : '';
            let m = time.m ? time.m + '月' : '';
            let d = time.d ? time.d + '天' : '';
            return usedTime = y + m + d;
        }
    }
    const getNewDiff=(sDate1, sDate2)=> {
    let flag = [1, 3, 5, 7, 8, 10, 12, 4, 6, 9, 11, 2];
    let start = new Date(sDate1);
    let end = new Date(sDate2);
    let year = end.getFullYear() - start.getFullYear();
    let month = end.getMonth() - start.getMonth();
    let day = end.getDate() - start.getDate();
    if (month < 0) {
      year--;
      month = end.getMonth() + (12 - start.getMonth());
    }
    if (day < 0) {
      month--;
      let index = flag.findIndex((temp) => {
        return temp === start.getMonth() + 1
      });
      let monthLength;
      if (index <= 6) {
        monthLength = 31;
      } else if (index > 6 && index <= 10) {
        monthLength = 30;
      } else {
        monthLength = 28;
      }
      day = end.getDate() + (monthLength - start.getDate());
    };
    return {
      y: year,
      m: month,
      d: day + 1
    }
    //   console.log(year,month,day)
  }
  const data1 = [
    { name: '资产名称', value: deviceName },
    { name: '资产厂商', value: manufacturer },
    { name: '资产型号', value: deviceName },
    { name: '资产IP', value: ip },
    { name: '资产序列号', value: serialNum },
    { name: '资产类型', value: joinDeviceType },
    { name: '资产U数', value: deviceUNumber },
    { name: '资产重量(KG)', value: deviceWeight },
    { name: '资产额定功率(W)', value: deviceRatedPower },
    { name: '资产智能标签', value: tag },
    { name: '投入使用日期', value: productionDate },
    { name: '使用年限', value:getUseTime(productionDate) },
    { name: '资产责任人', value: chargePerson },
    { name: '描述', value: description },
  ]
  const data2 = [
   
    {
      name: '资产状态', value: [{
        label: '已接收',
        value: 'receive'
      }, {
        label: '已入库',
        value: 'reserve'
      }, {
        label: '已上架',
        value: 'onShelf'
      }, {
        label: '已下架',
        value: 'offShelf'
      }, {
        label: '已迁出',
        value: 'emigrate'
      }].find(item => item.value === info?.assetStatus)?.label
    },
    { name: '纳管状态', value: +info?.incorporateManagementStatus == 1 ? '已纳管' : '未纳管' },
    { name: '使用状态', value: +info?.usedState == '1' ? '在用' : info?.usedState == '0' ? '闲置' : '报废' },
    { name: '供电状态', value: +info?.powerSupplyStatus === 1 ? '已上电' : '未上电' },
    { name: '业务状态', value: +info?.bussinessStatus == 1 ? '已上线' : '未上线' },
    { name: '关联业务', value: joinBussiness },
    // { name: '资产序列号', value: serialNum },
    // { name: '资产类型', value: joinDeviceType },
    { name: '维保信息', value: +info?.maintenanceStatus == 1 ? '已填写' : '未填写' },
    { name: '维保状态',color:info.maintenanceDeadLineStatus==='passed'?colors.critical:
    info.maintenanceDeadLineStatus==='unknown'?'':colors.ok,
     value: info.maintenanceDeadLineStatus==='unknown'? '未知' :info.maintenanceDeadLineStatus==='passed'? `已过保(过保${info.maintenanceSurplusDay}天)`:`未过保(剩余${info.maintenanceSurplusDay}天)` },
    
  
  ]

  const data3 = [
    { name: '所在数据中心', value: info?.joinDataCenter },
    { name: '所在机房', value: info?.joinDataCenter?.split('-')[1] },
    { name: '所在机柜', value: info?.joinDataCenter?.split('-')[2] },
    { name: '开始U位', value: info?.startU },
    { name: '结束U位', value: info?.endU },

  ]
  const data4 = [
    { name: '订单号', value: info?.orderId },
    { name: '供应商', value: info?.supplier },
    { name: '采购日期', value: info?.purchaseDate },
    { name: '采购金额(元)', value: info?.purchaseMoney },

  ]
  const contractType = {
    '0':'第三方维保',
    '1':'原厂维保',
    '2':'混合维保',
  }
  const data5 = [
    { name: '合同名称', value: info?.contractName },
    { name: '合同编号', value: info?.contractId },
    { name: '维保类型', value: info?.maintenanceType?contractType[ info.maintenanceType]:'' },
    { name: '维保商', value: info?.maintenanceManufacturer },
    { name: '维保日期', value: info?.endDate?info.startDate+'~'+info.endDate:'' },
    { name: '维保期限', value: info?.maintenanceDeadLine },
    { name: '维保服务方式', value: info?.maintenanceServerWay },
    { name: '维保联系方式', value: info?.maintenanceContactWay },

  ]
  return (
    <TabNavigator key="zidee"
    
      titleItem={[
        { name: "资产基本信息", data: data1,key:'zjx1' },
        { name: "资产状态信息", data: data2,key:'zjx2' },
        { name: "资产位置信息", data: data3,key:'zjx3' },
        { name: "资产采购信息", data: data4,key:'zjx4' },
        { name: "资产维保信息", data: data5,key:'zjx5' },
      ]}
      renderItem={data => <DetailRenderItem data={data} />}
    />
  )
}

export default Details
