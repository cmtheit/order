import {orderConfig, globalConfig} from "./config";
import * as dayjs from "dayjs";


export
const order = new
class Order implements order {
    readonly config: orderConfig = orderConfig;
    readonly doState: doState;
    readonly payState: payState;

    constructor() {
        const flow = {
            begin: dayjs(this.config.flow.begin, globalConfig.timeFormat.begin),
            due: dayjs(this.config.flow.due, globalConfig.timeFormat.due),
            actual: this.config.flow.actual.map(value => {
                return dayjs(value, globalConfig.timeFormat.actual)
            })
        }
        const totalPaid = this.config.wealth.payTimes.reduce((previousValue, currentValue) => {
            return {
                time: "",
                money: currentValue.money + previousValue.money
            }
        }).money
        if (totalPaid === 0) {
            this.payState = "no"
        } else if (totalPaid > 0){
            if (totalPaid < this.config.wealth.total) {
                this.payState = "part"
            } else if (totalPaid === this.config.wealth.total) {
                this.payState = "finish"    // 完成支付
            }
        } else {
            this.payState = "unknown"   // 未知的错误状态
        }

        if (flow.due.isAfter(flow.begin)) {
            if (dayjs().isBefore(flow.begin)) {
                this.doState = "before"
            } else if ()
        }
        if (flow.due.isAfter(flow.begin) && ) {
        } else if (flow.due.isAfter(flow.begin))
    }
}