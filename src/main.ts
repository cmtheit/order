import {program} from "commander";
import {initCmd} from "./subcommand/init/init";
import {makeCmd} from "./subcommand/make/make";
import {payCmd} from "./subcommand/pay/pay";
import {createCmd} from "./subcommand/create/create";
import {deliCmd} from "./subcommand/deli/deli";
import {configCmd} from "./subcommand/config/config";

program.name("order")
    .version("2.0.0")
    .description("创建、打包、管理 order 项目")
    .addCommand(initCmd)
    .addCommand(makeCmd)
    .addCommand(payCmd)
    .addCommand(createCmd)
    .addCommand(deliCmd)
    .addCommand(configCmd)

program.parse()