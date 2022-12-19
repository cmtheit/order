import {program} from "commander";
import {init} from "./subcommand/init/init";
import {make} from "./subcommand/make/make";

program.name("order")
    .version("0.1.0")
    .description("创建、打包、管理 order 项目")
    .addCommand(init)
    .addCommand(make)

program.parse()