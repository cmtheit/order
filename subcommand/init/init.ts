import {Command, program} from "commander";
import {writeFileSync} from "fs";
import {config_file_path} from "../../constants";

export
const init = new Command("init")

init.option("-c <string>", "编号")
    .option("-n <string>", "名称")
    .option("-d <string>", "输出压缩文件路径")
    .option("-b <string>", "起始时间")
    .option("-d <string>", "截止时间")
    .option("-w <number>", "财富")
    .option("-i [<string>]", "输入路径")
    .action(() => {
    const opts = init.opts()
    const cfg = {
        "code": opts.c || "A00000",
        "name": opts.n || "iorder",
        "flow": {
            "begin": opts.b || new Date().toLocaleString(),
            "due": opts.d || new Date().toLocaleString(),
            "actual": []
        },
        "tech-tag": [],
        "wealth": {
            "total": opts.w && parseFloat(opts.w) || 0,
            "pay-time": []
        },
        "omk": {
            "include": [],
            "archive-type": "zip",
            "delivery": `${opts.n || "iorder"}.zip`
        },
        "comment": ""
    }
    const ctt = JSON.stringify(cfg, null, 4);
    writeFileSync("order.config.json", Buffer.alloc(ctt.length, ctt, "utf-8"));
    console.log("Init order file at ", process.cwd())
    console.log("See", config_file_path)
})