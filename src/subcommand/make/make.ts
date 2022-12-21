/**
 * 读取 Omk.toml 文件，并利用插件创建输出
 */
import {configObj} from "../../config";
import * as EventEmitter from "events";
import {globby} from "globby";
import * as JSZip from "jszip";
import * as fs from "fs";
import * as path from "path";
import {maker} from "../../../typing/maker";
import {Command} from "commander";
import chalk from "chalk";

const makerObj = new
    // @ts-ignore
    class Maker extends EventEmitter implements maker {
        private readonly zipper: JSZip = new JSZip();
        /**
         * 打包器
         */
        constructor() {
            super();
            this.on('make', () => {
                if (!configObj.configStruct.orderConfig.inited) {
                    configObj.configStruct.orderConfig.once('inited', () => {
                        this.make()
                    })
                } else {
                    this.make()
                }
            })
        }

        private static archiveDir(pth: string, zipper: JSZip) {
            zipper.folder(pth)
            const chd = fs.readdirSync(pth)
            for (const c of chd) {
                const p = `${pth}/${c}`
                const s = fs.lstatSync(p);
                if (s.isDirectory()) {
                    Maker.archiveDir(p, zipper);
                } else {
                    Maker.archiveFile(p, zipper)
                }
            }
        }

        private static archiveFile(pth: string, zipper: JSZip) {
            zipper.file(pth, fs.readFileSync(pth))
        }

        make() {
            globby(configObj.configStruct.orderConfig.configStruct.make.includes)
                .then((targets) => {
                    for (const pth of targets) {
                        const stat = fs.lstatSync(pth)
                        if (stat.isDirectory()) {
                            Maker.archiveDir(pth, this.zipper)
                        } else {
                            Maker.archiveFile(pth, this.zipper)
                        }
                    }
                    return targets
                })
                .then((targets) => {
                    return targets.map(target => {
                        return path.resolve(process.cwd(), target)
                    })
                })
                .then((targets) => {
                    this.zipper.generateAsync({type: "arraybuffer"})
                        .then((content) => {
                            fs.writeFile(configObj.configStruct.orderConfig.configStruct.make.delivery, Buffer.from(content), () => {
                                console.log('打包')
                                targets.forEach((target) => {
                                    console.log(`\t${chalk.blue(target)}`)
                                })
                                console.log("===> ", chalk.blue(configObj.configStruct.orderConfig.configStruct.make.delivery));
                                console.log(chalk.yellow('老板恭喜發財！'))
                            });
                        })
                })
        }
    }


export
const makeCmd = new Command("make")
    .description("打包输出")
    .action(() => {
        makerObj.emit('make')
    })
