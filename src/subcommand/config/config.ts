/**
 * 检查用户下的 .order 文件，读取或者设置相关配置
 */

import {Command} from "commander";
import chalk from "chalk";
import {config_init} from "./subcommand/init/init";
import {config_set} from "./subcommand/set/set";
import {error, warning} from "../../../util/error";
import * as fs from "fs";
import * as ini from "ini"

export
const config = new Command("config")
    .description("Read & write ${HOME}/.order/order.ini")
    .action(config_action)
    .addCommand(config_init)
    .addCommand(config_set)

function config_action() {
    if (fs.existsSync(order_config_file_ini)) {
        try {
            const orderini = new GlobalCfg();
            orderini.show_config();
        } catch (e) {
            throw "Error occured when resolving order.ini file. Please delete it, then try run 'order config init'"
        }
    } else {
        uninited();
    }
}

/**
 * .order 配置根目录
 * 以及其下的 order.ini文件
 */
export
const order_config_dir = fs.realpathSync(`${process.env.HOME}/.order`);
export
const order_config_file_ini = fs.realpathSync(`${order_config_dir}/order.ini`);

/**
 * 未正确初始化 .order 配置
 */
function uninited() : void {
    throw 'No .order directory found. Please run \'order config init\' first.'
}

interface GlobalcfgClass extends Globalcfg {
    show_config: () => void;
    show_root_config: () => void;
}

/**
 * 打印配置，当没有输入子命令时调用
 * @param config Config object that returned by ini.parse.
 */
class GlobalCfg implements GlobalcfgClass {
    public root?: string[];
    constructor() {
        fs.readFile(order_config_file_ini, {encoding: 'utf-8'}, (err, data) => {
            if (err) {
                error(err.message)
                process.exit()
            } else {
                const config = ini.parse(data) as Globalcfg;
                Object.assign(this, data);
            }
        })
    }
    show_config() {
        Promise.resolve()
            .then(() => {
                if (!Array.isArray(this.root)) {
                    throw "Config parameter 'root' should be an array of string that represent of an dir of a bundle of orders."
                }
                for (const prop in this) {
                    warning((prop), ":")
                    switch (prop) {
                        case "root":
                            this.show_root_config();
                            break;
                        default:
                            break;
                    }
                }
            }).catch((err) => {
                error(err);
            })
    }
    show_root_config() {
        for (const p of this.root) {
            if (fs.existsSync(p)) {
                const orders = fs.readdirSync(p);
                console.log(`\t${p} (${orders.length})`)
            } else {
                throw `\t${p} (Not exists)`
            }
        }
    }
}


