/**
 * 读取 Omk.toml 文件，并利用插件创建输出
 */
import * as JSZip from "jszip";
import {gzip} from "zlib";
import {Command, program} from "commander";
import {lstatSync, opendirSync, readdirSync, readFile, readFileSync, writeFileSync} from "fs";
import {config_file_path} from "../../constants";
import * as path from "path";
import {it} from "node:test";

function archiveDir(d: string, jszip: JSZip) {
    jszip.folder(d)
    const chd = readdirSync(d)
    for (const c of chd) {
        const p = `${d}/${c}`
        const s = lstatSync(p);
        if (s.isDirectory()) {
            archiveDir(p, jszip);
        } else {
            archiveFile(p, jszip);
        }
    }
}

function archiveFile(f: string, jzip: JSZip) {
    jzip.file(f, readFileSync(f))
}

export
const make = new Command("make")
make.action(() => {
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