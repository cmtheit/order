/**
 * 所谓 Errorno ，即一些知名错误消息及其退出码
 */

interface Errno {
    readonly errMsg: string;
    readonly errCode: number;
}
