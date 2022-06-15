import { getHeightDp, getWidthDp } from "../../size"
import colors from "./colors"

const selectBg = 'rgba(52,123,255,0.2)'
const noSelectBg = 'rgba(22,18,48,0.1)'

export default {
  // date
  selectbydiv1: {
    padding: getHeightDp(10),
    backgroundColor: selectBg,
    width: getWidthDp(90),
    height: getHeightDp(60),
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: getHeightDp(10),
  },
  noselectbydiv1: {
    padding: getHeightDp(10),
    backgroundColor: noSelectBg,
    width: getWidthDp(90),
    height: getHeightDp(60),
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: getHeightDp(10),
  },
  selectbytext1: {
    color: colors.feishu7,
    fontSize: 12
  },
  noselectbytext1: {
    fontSize: 12
  },


  cascadeselectbydiv: {
    height: getHeightDp(60),
    justifyContent: 'center',
    alignItems: 'center',
  },
  cascadenoselectbydiv: {
    height: getHeightDp(60),
    justifyContent: 'center',
    alignItems: 'center',
  },
  gjcascadeselectbydiv: {
    backgroundColor: selectBg,
    width: getWidthDp(85),
    height: getHeightDp(60),
    justifyContent: 'center',
    alignItems: 'center',
  },
  gjcascadenoselectbydiv: {
    backgroundColor: noSelectBg,
    width: getWidthDp(85),
    height: getHeightDp(60),
    justifyContent: 'center',
    alignItems: 'center',
  },


  cascadeselectbyText: {
    color: colors.feishu7,
    fontSize: 12
  },
  cascadenoselectbyText: {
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
  },

  headerStyle: {
    height: getHeightDp(220),
    backgroundColor: colors.headerBg,
    borderBottomWidth: 0,
    elevation: 0
  },
  headerStyleDashBoard:{
    height: getHeightDp(150),
    backgroundColor: colors.headerBg,
    borderBottomWidth: 0,
    elevation: 0
  }
}