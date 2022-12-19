/**
 * 统计输出 .order 配置文件夹下的配置的 order 根下的所有 order 项目的相关信息
 */
import * as JSZip from "jszip";
import {gzip} from "zlib";
import {Command} from "commander";
import {lstatSync, readFileSync, writeFileSync} from "fs";
import {config_file_path} from "../../constants";
import * as path from "path";

export
const statistic = new Command("statistic")
statistic.action(() => {
    // 读取配置文件
    const cfg = JSON.parse(readFileSync(config_file_path).toString('utf-8')) as Cfg;
    switch (cfg.omk["archive-type"]) {
        case 'zip':
            const jszip = new JSZip()
            for (const item of cfg.omk.include) {
                const rs = lstatSync(item);
                if (rs.isDirectory()) {
                    archiveDir(item, jszip)
                } else {
                    archiveFile(item, jszip)
                }
            }
            // 写入 zip 文件
            jszip.generateAsync({type: "arraybuffer"})
                .then((content) => {
                    writeFileSync(cfg.omk.delivery, Buffer.from(content));
                })
    }
    console.log("已打包")
    cfg.omk.include.forEach((value) => {
        console.log('\t',value);
    })
    console.log("===> ", cfg.omk.delivery);
    console.log("老板恭喜發財！")
})