/**
 * 检查用户下的 .order 文件，读取或者设置相关配置
 */

import {Command} from "commander";
import {configInitCmd} from "./subcommand/init/init";

export
const configCmd = new Command("config")
    .description("Read & write ${HOME}/.order/order.ini")
    .addCommand(configInitCmd)