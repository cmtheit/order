/**
 * config 子命令 init，初始化 .order/order.ini配置文件
 * 初始化 .order 文件夹
 */

import {Command} from "commander";
import {order_config_file_ini, order_config_dir} from "../../config";
import chalk from "chalk";
import * as fs from "fs"
import {error, warning} from "../../../../../util/error";


const init_ctt = "; order config file\n" +
        "; Specifying all roots thad orders settle.\n" +
        "; When using order statistic commad, dirs under dirs specified in the root configuration will be read and be treat as orders.\n"

/**
 * 初始化 init 文件
 */
function init_init_file() {
    fs.writeFileSync(order_config_file_ini, init_ctt, {encoding: 'utf-8'});
}

export
const config_init = new Command("init")
    .description(`Create ${order_config_dir} directory and ${order_config_file_ini} file. `)
    .option("-f, --force", `Force recreate. Regradless the existence of ${order_config_dir} and ${order_config_file_ini}`)
    .action(() => {
        const opts = config_init.opts();
        Promise.resolve()
            .then(() => {
                if (opts.f) {
                    if (!fs.existsSync(order_config_dir)) {
                        try {
                            fs.mkdirSync(order_config_dir)
                        } catch(e) {
                            throw `Create ${order_config_dir} error with ${e}`
                        }
                        console.log(`Create ${order_config_dir} successfully.`)
                    } else {
                        console.log(`${order_config_dir} has already existed.`);
                    }
                    try {
                        fs.writeFileSync(order_config_file_ini, init_ctt, {encoding: 'utf-8'});
                    } catch(e) {
                        throw `Create ${order_config_file_ini} error with: ${e}`
                    }
                    console.log(`Create ${order_config_file_ini} successfully.`)
                } else {
                    if (fs.existsSync(order_config_dir)) {
                        warning(`Directory ${order_config_dir} has already existed.`)
                    } else {
                        if (fs.existsSync(order_config_file_ini)) {
                            warning(`File ${order_config_file_ini} has already existed.`)
                        } else {
                            try {
                                fs.writeFileSync(order_config_file_ini, init_ctt, {encoding: 'utf-8'})
                            } catch (e) {
                                throw `Create ${order_config_file_ini} error with: ${e}`
                            }
                            console.log(chalk.green(`Create ${order_config_file_ini} successfully.`))
                        }
                    }
                }
            })
            .catch((e) => {
                error(e)
            })
    })