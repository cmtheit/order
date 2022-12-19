import {Dayjs} from "dayjs";

export
interface orderConfig {
    /**
     * 版本 2.0.0以上的 order.config.json 的内容
     */
    version: version,       // order 的版本
    code: string,           // 单子代号
    name: string,           // 单子名称
    flow: {                  // 交付工作流
        begin: string,      // 开始
        due: string,        // 期限
        actual: string[]    // 实际交付时间
    },
    techTags: string[],     // 技术标签
    wealth: {               // 价格相关信息
        total: number,      // 总价格
        payTimes: {         // 到手时间和数量信息
            time: string,   // 到手时间
            money: number   // 到手数量
        }[]
    },
    make: {                 // 交付配置信息
        includes: string[], // 匹配那些文件，格式兼容 C语言 fnmatch 函数
        archiveType: "zip", // 交付资源压缩类型，目前仅支持 ".zip"
        delivery: string    // 打包文件路径
    },
    comment: string         // 评注内容
}

export
interface globalConfig {
    /**
     * .order / order.ini 文件配置格式
     */
    orderConfigFilePath: string          // 默认值为 "order.config.json"
    ordersRoots: string[]               // 默认为空数组，每一个元素代表一个目录
    timeFormat: {                       // 时间格式字符串，支持的时间格式见： https://dayjs.gitee.io/docs/zh-CN/parse/string-format
        begin: string,
        due: string,
        actual: string,
        pay: string
    }
}

export
interface programConfig {
    globalConfigRoot: string,           // 全局配置 .order 文件夹所在根目，默认为 $HOME/.order，目前不可配置
    orderIniPath: string               // 全局配置文件夹下 order.ini的路径，默认为 order.ini
    launchTime: Dayjs
}