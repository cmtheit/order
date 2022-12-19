import * as path from "path";
import * as fs from "fs";
import * as ini from "ini";
import * as dayjs from "dayjs"
import {version} from "./version";
import {Dayjs} from "dayjs";
import {programConfig, orderConfig, globalConfig} from "../typing/config";

export
const programConfig  = new
class ProgramConfig implements programConfig {
    /**
     * 程序配置对象，为硬编码的程序常量
     */
    globalConfigRoot: string;
    orderIniPath: string;
    launchTime: Dayjs = dayjs();

    constructor() {
        this.globalConfigRoot = path.resolve(process.env.HOME!, ".order");
        this.orderIniPath = path.resolve(this.globalConfigRoot, "order.ini");
    }

    hasInited(): boolean {
        return fs.existsSync(this.globalConfigRoot) && fs.existsSync(this.orderIniPath);
    }

    init(): void {
        fs.mkdir(this.globalConfigRoot, () => {});
        fs.writeFile(this.orderIniPath, `orderConfigFilePath: ${globalConfig.orderConfigFilePath}
[timeFormat]
begin: ${globalConfig.timeFormat.begin}
due: ${globalConfig.timeFormat.due}
actual: ${globalConfig.timeFormat.actual}
pay: ${globalConfig.timeFormat.pay}`, () => {});
    }
}

abstract class FileStyleConfig {
    /**
     * 文件型配置接口
     */
    /**
     * 将配置写到文件中
     */
    abstract writeBack(): void;
}

export
const globalConfig = new
class GlobalConfig extends FileStyleConfig implements globalConfig {
    /**
     * order.ini 文件配置对象
     */
    orderConfigFilePath = "order.config.json";
    ordersRoots: string[] = [];
    private static readonly defaultTimeFormat = "YYYY-MM-DD HH:mm:ss"
    timeFormat = {                       // 时间格式字符串
        begin: GlobalConfig.defaultTimeFormat,
        due: GlobalConfig.defaultTimeFormat,
        actual: GlobalConfig.defaultTimeFormat,
        pay: GlobalConfig.defaultTimeFormat
    };

    constructor() {
        super();
        if (programConfig.hasInited()) {
            fs.readFile(programConfig.orderIniPath, (err, data) => {
                const config = ini.parse(data.toString()) as globalConfig;
                Object.assign(this, config);
            })
        }
    }

    writeBack() {
        fs.writeFile(programConfig.orderIniPath, ini.stringify(this), () => {})
    }
}

export
const orderConfig = new
class OrderConfig extends FileStyleConfig implements orderConfig {
    code: string = "0";
    comment: string = "";
    flow: { begin: string; due: string; actual: string[] } = {
        begin: dayjs(new Date()).format(globalConfig.timeFormat.begin),
        due: dayjs(new Date()).format(globalConfig.timeFormat.due),
        actual: []
    };
    make: { includes: string[]; archiveType: "zip"; delivery: string } = {
        includes: [],
        archiveType: "zip",
        delivery: "dist.zip"
    };
    name: string = "order";
    techTags: string[] = [];
    version: version = version.version;
    wealth: { total: number; payTimes: { time: string; money: number }[] } = {
        total: 0,
        payTimes: []
    };

    constructor() {
        super()
        fs.readFile(globalConfig.orderConfigFilePath, (err, data) => {
            const config = JSON.parse(data.toString()) as orderConfig;
            Object.assign(this, config);
        })
    }

    writeBack() {
        fs.writeFile(globalConfig.orderConfigFilePath, Buffer.from(JSON.stringify(this)), () => {})
    }
}