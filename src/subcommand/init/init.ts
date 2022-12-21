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
    .action(() => {
        const opts = initCmd.opts();
        const orderConfigObj = configObj.configStruct.orderConfig
        orderConfigObj.emit('set', 'code', opts.c)
        orderConfigObj.emit('set', 'name', opts.n)
        initer.emit('init')
    })