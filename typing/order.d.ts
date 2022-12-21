import {orderConfig} from "./config";

type payState =
    | "no"          // 尚未付款
    | "part"        // 付部分款项
    | "finish"      // 完成付款
    | "unknown";    // 未知状态
type doState =
    | "before"      // 在开始之前
    | "doing"       // 正在工作
    | "deliveried"  // 已经有交付版本
    | "outdate"     // 超过时间期限
    | "unknown"     // 未知状态

interface order {
    readonly config: orderConfig
    readonly payState: payState
    readonly doState: doState
}