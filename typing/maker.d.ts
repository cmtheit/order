import * as JSZip from "jszip";
import * as EventEmitter from "events";

interface maker extends EventEmitter {
    zipper: JSZip
}