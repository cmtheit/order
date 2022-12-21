/**
 * 创建一个文件夹，包含 order.config.json 文件
 */

import {Command} from "commander";
import {creater} from "../../../typing/creater";
import * as EventEmitter from "events";
import {configObj} from "../../config";
import chalk from "chalk";
import * as fs from "fs";
import * as path from "path";

const creater = new
class Creater extends EventEmitter implements creater {
    constructor() {
        super();
        this.on('create', (dist: string) => {
            if (!configObj.configStruct.globalConfig.inited) {
                configObj.configStruct.globalConfig.once('inited', () => {
                    if (!configObj.configStruct.orderConfig.inited) {
                        configObj.configStruct.orderConfig.once('inited', () => {
                            this.create(dist)
                        })
                    } else {
                        this.create(dist)
                    }
                })
            } else {
                if (!configObj.configStruct.orderConfig.inited) {
                    configObj.configStruct.orderConfig.once('inited', () => {
                        this.create(dist)
                    })
                } else {
                    this.create(dist)
                }
            }
        })
    }
    create(dist: string) {
        fs.mkdir(dist, () => {
            configObj.configStruct.globalConfig.configStruct.orderConfigFilePath = path.resolve(process.cwd(), dist, configObj.configStruct.globalConfig.configStruct.orderConfigFilePath);
            configObj.configStruct.orderConfig.configStruct.code = dist
            configObj.configStruct.orderConfig.configStruct.name = dist
            configObj.configStruct.orderConfig.once('writeBacked', () => {
                console.log('创建 order 项目目录', chalk.blue(path.resolve(process.cwd(), dist)), chalk.green('成功'))
                console.log('创建 order 配置文件', chalk.blue(configObj.configStruct.globalConfig.configStruct.orderConfigFilePath), chalk.green('成功'))
            })
            configObj.configStruct.orderConfig.emit('writeBack')
        });
    }
}

export
const createCmd = new Command('create')
    .description('创建 order 项目目录')
    .action(() => {
        if (createCmd.args[0] === undefined) {
            console.log(chalk.red("请指定目录名"))
        } else {
            creater.emit('create', createCmd.args[0])
        }
    })