/**
 * config 子命令 init，初始化 .order/order.ini配置文件
 * 初始化 .order 文件夹
 */

import {Command} from "commander";
import {configObj} from "../../../../config";
import chalk from "chalk";
import * as fs from "fs"
import * as EventEmitter from "events";

const configIniter = new
class ConfigIniter extends EventEmitter {
    constructor() {
        super();
        this.on('configInit', () => {
            if (!configObj.configStruct.globalConfig.inited) {
                configObj.configStruct.globalConfig.once('inited', () => {
                    this.configInit()
                })
            } else {
                this.configInit()
            }
        })
    }

    configInit(): void {
        fs.mkdir(configObj.configStruct.programConfig.configStruct.globalConfigRoot, () => {});
        console.log(`创建配置目录于 ${chalk.blue(configObj.configStruct.programConfig.configStruct.globalConfigRoot)}`)
        configObj.configStruct.globalConfig.once('writeBacked', () => {
            console.log(`重写初始化配置文件于 ${chalk.blue(configObj.configStruct.programConfig.configStruct.orderIniPath)}`)
        })
        configObj.configStruct.globalConfig.emit('writeBack')
    }
}

/**
 * 初始化 init 文件
 */
export
const configInitCmd = new Command("init")
    .description(`创建 ${chalk.blue(configObj.configStruct.programConfig.configStruct.globalConfigRoot)} 目录并创建 ${configObj.configStruct.programConfig.configStruct.orderIniPath} 文件. `)
    .action(() => {
        configIniter.emit('configInit')
    })