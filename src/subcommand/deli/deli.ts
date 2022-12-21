/**
 * 交付 order 项目
 */

import {Command} from "commander";
import * as EventEmitter from "events";
import {configObj} from "../../config";
import chalk from "chalk";

const delier = new
class Delier extends EventEmitter {
    constructor() {
        super();
        this.on('deli', () => {
            if (!configObj.configStruct.orderConfig.inited) {
                configObj.configStruct.orderConfig.once('inited', () => {
                    this.deli()
                })
            } else {
                this.deli()
            }
        })
    }
    private deli() {
        const timeString = configObj.configStruct.programConfig.configStruct.launchTime.format(configObj.configStruct.globalConfig.configStruct.timeFormat.actual)
        configObj.configStruct.orderConfig.configStruct.flow.actual.push(timeString)
        configObj.configStruct.orderConfig.once('writeBacked', () => {
            console.log(`已于 ${chalk.blue(timeString)} 交付.`)
        })
        configObj.configStruct.orderConfig.emit('writeBack')
    }
}

export
const deliCmd = new Command('deli')
    .description('交付代码！')
    .action(() => {
        delier.emit('deli')
    })