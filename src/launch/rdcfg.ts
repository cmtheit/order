/**
 * 读取配置文件（位于 /home/.order 之下）
 */

import * as fs from "fs"
import * as path from "path";


path.resolve(process.env.HOME!, ".order")