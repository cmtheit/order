import {Command} from "commander";
import {configObj} from "../../config";
import {initer} from "../../../typing/initer";
import * as EventEmitter from "events";
import chalk from "chalk";

const initer = new
class Initer extends EventEmitter implements initer {
    constructor() {
        super();
        this.on('init', () => {
            if (!configObj.configStruct.orderConfig.inited) {
                configObj.configStruct.orderConfig.once('inited', () => {
                    this.init()
                })
            } else {
                this.init()
            }
        })
    }
    init() {
        configObj.configStruct.orderConfig.once('writeBacked', () => {
            console.log(`在 ${chalk.blue(process.cwd())} 初始化 order 项目.`)
        })
        configObj.configStruct.orderConfig.emit('writeBack');
    }
}

export
const initCmd = new Command("init")
    .description("初始化 order 项目")
    .option("-c <string>", "编号")
    .option("-n <string>", "名称")
    .option("-w <number>", "单子总价")
    .action(() => {
        const opts = initCmd.opts();
        const orderConfigObj = configObj.configStruct.orderConfig
        if (!orderConfigObj.inited) {
            orderConfigObj.once('inited', () => {
                if (opts.c !== undefined) orderConfigObj.configStruct.code = opts.c
                if (opts.n !== undefined) orderConfigObj.configStruct.name = opts.n
                if (opts.w !== undefined) {
                    let value = parseFloat(opts.w)
                    if (isNaN(value)) {
                        console.log(chalk.red("error: 项目总价应为合法的数字！默认为0."))
                        value = 0
                    } else if (value < 0) {
                        console.log(chalk.yellow('warning: 项目总价小于0.'))
                    }
                    orderConfigObj.configStruct.wealth.total = value
                } else {
                    console.log(chalk.yellow('项目总价默认为 0￥.'))
                }
                initer.emit('init')
            })
        } else {
            if (opts.c !== undefined) orderConfigObj.configStruct.code = opts.c
            if (opts.n !== undefined) orderConfigObj.configStruct.name = opts.n
            if (opts.w !== undefined) {
                let value = parseFloat(opts.w)
                if (value === null) {
                    console.log(chalk.red("warning: 项目总价应为合法的数字！默认为0"))
                    value = 0
                }else if (value < 0) {
                    console.log(chalk.yellow('warning: 项目总价小于0.'))
                }
                orderConfigObj.configStruct.wealth.total = value
            } else {
                console.log(chalk.yellow('项目总价默认为 0￥.'))
            }
            initer.emit('init')
        }
    })