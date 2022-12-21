import {configObj} from "./config";
import {orderConfig, globalConfig, programConfig} from "../typing/config";
import {order, doState, payState} from "../typing/order";
import * as dayjs from "dayjs";

export
const orderObj = new
class Order implements order {
    readonly config: orderConfig = configObj.configStruct.orderConfig;
    readonly doState: doState;
    readonly payState: payState;

    constructor() {
        const flow = {
            begin: dayjs(this.config.configStruct.flow.begin, configObj.configStruct.globalConfig.configStruct.timeFormat.begin),
            due: dayjs(this.config.configStruct.flow.due, configObj.configStruct.globalConfig.configStruct.timeFormat.due),
            actual: this.config.configStruct.flow.actual.map(value => {
                return dayjs(value, configObj.configStruct.globalConfig.configStruct.timeFormat.actual)
            })
        }
        if (flow.due.isAfter(flow.begin)) {
            if (configObj.configStruct.programConfig.configStruct.launchTime.isBefore(flow.begin)) {
                this.doState = "before"
            } else if (configObj.configStruct.programConfig.configStruct.launchTime.isAfter(flow.begin) && configObj.configStruct.programConfig.configStruct.launchTime.isBefore(flow.due)) {
                this.doState = "doing"
            } else {
                this.doState = "outdate"
            }
        } else {
            this.doState = "unknown"
        }
        const totalPaid = this.config.configStruct.wealth.payTimes.reduce((previousValue, currentValue) => {
            return {
                time: "",
                money: currentValue.money + previousValue.money
            }
        }).money
        if (totalPaid === 0) {
            this.payState = "no"
        } else if (totalPaid > 0){
            if (totalPaid < this.config.configStruct.wealth.total) {
                this.payState = "part"
            } else if (totalPaid === this.config.configStruct.wealth.total) {
                this.payState = "finish"    // 完成支付
            } else {
                this.payState = "unknown"
            }
        } else {
            this.payState = "unknown"   // 未知的错误状态
        }
    }
}