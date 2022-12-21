import * as path from "path";
import * as fs from "fs";
import * as ini from "ini";
import * as dayjs from "dayjs"
import {version} from "./version";
import {
    programConfig,
    orderConfig,
    globalConfig,
    fileStyleConfig,
    baseConfig,
    programConfigStruct,
    globalConfigStruct,
    orderConfigStruct,
    configConfigStruct,
    config
} from "../typing/config";
import * as EventEmitter from "events";
import chalk from "chalk";

abstract class BaseConfig<Config> extends EventEmitter implements baseConfig<Config> {

    constructor() {
        super();
        this.init();
        this.addListener('set', (name: keyof this['configStruct'], value: this['configStruct'][typeof name]) => {
            if (value !== undefined) this.configStruct[name] = value
        })
    }
    abstract init(): void;

    abstract configStruct: Config;

    get(key: keyof Config): Config[typeof key] {
        return this.configStruct[key]
    }
}

const programConfigObj  = new
class ProgramConfig extends BaseConfig<programConfigStruct> implements programConfig {
    /**
     * 程序配置对象，为硬编码的程序常量
     */
    configStruct: programConfigStruct = {
        globalConfigRoot: path.resolve(process.env.HOME!, ".order"),
        orderIniPath: path.resolve(process.env.HOME!, ".order", "order.ini"),
        launchTime: dayjs()
    };

    init() {}

}

abstract class FileStyleConfig<Config> extends BaseConfig<Config> implements fileStyleConfig<Config>{
    /**
     * 文件型配置接口
     */
    inited: boolean = false;
    constructor() {
        super();
        this.on('writeBack', () => {
            this.writeBack()
        })
    }
    /**
     * 将配置写到文件中
     */
    init() {
        this.once('inited', () => {
            this.inited = true
        })
    }
    writeBack(): void {
        this.emit('writeBacked')
    }
}

const globalConfigObj = new
class GlobalConfig extends FileStyleConfig<globalConfigStruct> implements globalConfig {
    /**
     * order.ini 文件配置对象
     */

    private static readonly defaultTimeFormat = "YYYY-MM-DD HH:mm:ss"

    configStruct: globalConfigStruct = {
        orderConfigFilePath: "order.config.json",
        ordersRoots: [],
        timeFormat: {                       // 时间格式字符串
            begin: GlobalConfig.defaultTimeFormat,
            due: GlobalConfig.defaultTimeFormat,
            actual: GlobalConfig.defaultTimeFormat,
            pay: GlobalConfig.defaultTimeFormat
        },
        defaultPay: 0.5
    }

    constructor() {
        super();
        this.on('show', () => {
            this.show()
        })
    }

    hasInited(): boolean {
        /**
         * 检测一台机器是否运行过 order config init
         */
        return fs.existsSync(programConfigObj.configStruct.globalConfigRoot) && fs.existsSync(programConfigObj.configStruct.orderIniPath);
    }

    init() {
        super.init()
        if (this.hasInited()) {
            fs.readFile(programConfigObj.configStruct.orderIniPath, (err, data) => {
                if (data !== undefined) {
                    const config = ini.parse(data.toString()) as globalConfigStruct;
                    for (const attr in config) {
                        if (attr === 'timeFormat') {
                            Object.assign(this.configStruct.timeFormat, config[attr])
                        } else if (attr === "defaultPay") {
                            try {
                                const value = parseFloat(config[attr] as unknown as string)
                                if (value === null) {
                                    throw new Error("not a value")
                                } else if (value <= 0 || value > 1) {
                                    throw new Error("value error")
                                }
                                this.configStruct.defaultPay = value
                            } catch (e) {
                                console.log(chalk.yellow(`warning: ${programConfigObj.configStruct.orderIniPath} 配置的 ${attr} 属性应为 0~1 之间的小数，读到了${config[attr]}，舍弃. 默认为 0.5.`))
                            }
                        } else {
                            // @ts-ignore
                            this.configStruct[attr] = config[attr]
                        }
                    }
                } else {
                    console.log(chalk.yellow(`无法打开${programConfigObj.get('orderIniPath')}，请运行 order config init 初始化！`))
                }
                this.emit('inited')
            })
        } else {
            console.log(chalk.yellow(`没有初始化 .order 目录，建议运行 order config init 初始化！`))
        }
    }

    writeBack() {
        fs.writeFile(programConfigObj.configStruct.orderIniPath, ini.stringify(this.configStruct), () => {
            super.writeBack()
        })
    }

    show() {
        console.log(`Orders' configure file path(default order.config.json) is ${chalk.yellow(this.configStruct.orderConfigFilePath)}`)
        if (this.configStruct.ordersRoots.length > 0) {
            console.log(`Order roots are:`)
            for (const root of this.configStruct.ordersRoots) {
                if (fs.existsSync(root)) {
                    if (fs.lstatSync(root).isDirectory()) {
                        console.log(`\t${root} (${chalk.green(fs.readdirSync(root).length)}`)
                    } else {
                        console.log(`\t${root} (${chalk.red('not a directory')})`)
                    }
                } else {
                    console.log(`\t${root} (${chalk.red('not exists')})`)
                }
            }
        }
    }
}

const orderConfigObj = new
class OrderConfig extends FileStyleConfig<orderConfigStruct> implements orderConfig {
    configStruct: orderConfigStruct = {
        name: "order",
        code: "0",
        techTags: [],
        flow: {
            begin: programConfigObj.configStruct.launchTime.format(globalConfigObj.configStruct.timeFormat.begin),
            due: programConfigObj.configStruct.launchTime.format(globalConfigObj.configStruct.timeFormat.due),
            actual: []
        },
        make: {
            includes: [],
            archiveType: "zip",
            delivery: "dist.zip"
        },
        wealth: {
            total: 0,
            payTimes: []
        },
        version: version.version,
        comment: "",
    }

    init() {
        super.init()
        if (!globalConfigObj.inited) {
            globalConfigObj.once('inited', () => {
                fs.readFile(globalConfigObj.configStruct.orderConfigFilePath, (err, data) => {
                    if (data !== undefined) {
                        const config = JSON.parse(data.toString()) as orderConfigStruct;
                        Object.assign(this.configStruct, config);
                    }
                    this.emit("inited")
                })
            })
        } else {
            fs.readFile(globalConfigObj.configStruct.orderConfigFilePath, (err, data) => {
                if (data !== undefined) {
                    const config = JSON.parse(data.toString()) as orderConfigStruct;
                    Object.assign(this.configStruct, config);
                }
                this.emit("inited")
            })
        }
    }

    writeBack() {
        fs.writeFile(globalConfigObj.configStruct.orderConfigFilePath, Buffer.from(JSON.stringify(this.configStruct, null, 4)), () => {
            super.writeBack()
        })
    }
}

export
const configObj = new
class Config extends BaseConfig<configConfigStruct> implements config {
    configStruct: configConfigStruct = {
        programConfig: programConfigObj,
        globalConfig: globalConfigObj,
        orderConfig: orderConfigObj
    }
    init(): void {}
}