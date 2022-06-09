import { hdp, wdp } from "../../size"
import colors from "./colors"

const selectBg = 'rgba(52,123,255,0.2)'
const noSelectBg = 'rgba(22,18,48,0.1)'

export default {
  // date
  selectbydiv1: {
    padding: hdp(5),
    backgroundColor: selectBg,
    width: wdp(45),
    height: hdp(30),
    //borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: hdp(5),
    //borderColor: colors.feishu9,
    // borderWidth: 1
  },
  noselectbydiv1: {
    padding: hdp(5),
    backgroundColor: noSelectBg,
    width: wdp(45),
    height: hdp(30),
    // borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: hdp(5),
  },
  selectbytext1: {
    color: colors.feishu7,
    fontSize: 12
  },
  noselectbytext1: {
    // color: colors.grey5,
    fontSize: 12
  },



  // // cascade
  // commonselectbydiv: {
  //   padding: hdp(5),
  //   //  backgroundColor: colors.grey5,
  // },
  // commonnoselectbydiv: {
  //   padding: hdp(5),
  //   //   backgroundColor: '#fff',
  // },

  cascadeselectbydiv: {
    // backgroundColor: selectBg,
    //width: wdp(85),
    height: hdp(30),
    justifyContent: 'center',
    alignItems: 'center',
    // marginTop: hdp(3),
    // marginBottom: hdp(3),
  },
  cascadenoselectbydiv: {
    // backgroundColor: noSelectBg,
    // width: wdp(85),
    height: hdp(30),
    justifyContent: 'center',
    alignItems: 'center',
    // marginTop: hdp(3),
    // marginBottom: hdp(3),
  },
  gjcascadeselectbydiv: {
    backgroundColor: selectBg,
    width: wdp(85),
    height: hdp(30),
    justifyContent: 'center',
    alignItems: 'center',
    // marginTop: hdp(3),
    // marginBottom: hdp(3),
  },
  gjcascadenoselectbydiv: {
    backgroundColor: noSelectBg,
    width: wdp(85),
    height: hdp(30),
    justifyContent: 'center',
    alignItems: 'center',
    // marginTop: hdp(3),
    // marginBottom: hdp(3),
  },
  commonselectbytext: {
    color: colors.feishu7,
    fontSize: 12

  },
  commonnoselectbytext: {
    color: colors.grey1,
    fontSize: 12
  },
  cascadeselectbyText: {
    color: colors.feishu7,
    fontSize: 12
  },
  cascadenoselectbyText: {
    // backgroundColor: colors.grey5,
    fontSize: 12
  },


  selectFilterText: {
    color: colors.feishu7,
    fontWeight: 'bold',
    fontSize: 15
  },
  noselectFilterText: {
    color: 'black',
    fontSize: 15,
    // fontWeight: 'bold'
  },

  headerStyle: {
    height: hdp(150),
    backgroundColor: colors.headerBg,
    borderBottomWidth: 0,
    elevation: 0
  },
}