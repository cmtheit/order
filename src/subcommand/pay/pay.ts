/**
 * 获取报酬
 */

import {Command} from "commander";
import * as EventEmitter from "events";
import {configObj} from "../../config";
import chalk from "chalk";

const paier = new
class Deliverier extends EventEmitter {
    constructor() {
        super();
        this.on('pay', (money: number) => {
            if (!configObj.configStruct.orderConfig.inited) {
                configObj.configStruct.orderConfig.once('inited', () => {
                    this.pay(money)
                })
            } else {
                this.pay(money)
            }

        })
    }
    private pay(money: number) {
        money = money === -1 ? configObj.configStruct.orderConfig.configStruct.wealth.total * configObj.configStruct.globalConfig.configStruct.defaultPay : money
        console.log('总价', configObj.configStruct.orderConfig.configStruct.wealth.total)
        configObj.configStruct.orderConfig.configStruct.wealth.payTimes.push({
            time: configObj.configStruct.programConfig.configStruct.launchTime.format(configObj.configStruct.globalConfig.configStruct.timeFormat.pay),
            money
        })
        configObj.configStruct.orderConfig.once('writeBacked', () => {
            console.log(`已于 ${configObj.configStruct.programConfig.configStruct.launchTime.format(configObj.configStruct.globalConfig.configStruct.timeFormat.pay)} 成功获得报酬 ${chalk.yellow(money.toString())}￥
老板想好怎么奖励自己了嘛？！`)
            this.emit("paid")
        })
        configObj.configStruct.orderConfig.emit('writeBack')
    }
}

export
const payCmd = new Command('pay')
    .description("在程序运行时刻获取命令行给出的报酬数目")
    .action(() => {
        const money = payCmd.args[0]
        if (money !== undefined) {
            const value = parseInt(money)
            if (isNaN(value)) {
                console.log(chalk.red("Pay 数目不合法."))
            } else {
                paier.emit('pay', value)
            }
        } else {
            paier.emit('pay', -1)
        }
    })