import { hdp, wdp } from "../../size"
import colors from "./colors"


export default {
  // date
  selectbydiv1: {
    padding: hdp(5),
    backgroundColor: '#e0ffff',
    width: wdp(50),
    height: hdp(30),
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: hdp(5),
    borderColor: colors.feishu9,
    borderWidth: 1
  },
  noselectbydiv1: {
    padding: hdp(5),
    backgroundColor: colors.grey5,
    width: wdp(50),
    height: hdp(30),
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: hdp(5),
  },
  selectbytext1: {
    color: colors.feishu7,
  },
  noselectbytext1: {
    backgroundColor: colors.grey5,
  },

  // cascade
  commonselectbydiv: {
    padding: hdp(5),
    backgroundColor: colors.grey5,
  },
  commonnoselectbydiv: {
    padding: hdp(5),
    // backgroundColor: '#fff',
  },
  commonselectbytext: {
    color: colors.feishu7,
  },
  commonnoselectbytext: {
    color: colors.grey1,
  },

  cascadeselectbydiv: {
    padding: hdp(5),
    backgroundColor: '#e0ffff',
    width: wdp(85),
    height: hdp(30),
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: hdp(5),
    borderColor: colors.feishu9,
    borderWidth: 1
  },
  cascadenoselectbydiv: {
    padding: hdp(5),
    backgroundColor: colors.grey5,
    width: wdp(85),
    height: hdp(30),
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: hdp(5)
  },
  cascadeselectbyText: {
    color: colors.feishu7,
  },
  cascadenoselectbyText: {
    backgroundColor: colors.grey5,
  }
}