/**
 * config 子命令 set
 */

import {Command} from "commander";

export
const config_set = new Command("set")
    .description("First argument refer to the config parameter, rest of arguments set to its value.")
