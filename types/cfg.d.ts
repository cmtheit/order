interface Cfg {
    code: string,
    name: string,
    flow: {
        begin: string,
        "due": string,
        actual: string[]
    },
    "tech-tag": string[],
    wealth: {
        total: number,
        "pay-time": {
            time: string,
            money: number
        }[]
    },
    omk: {
        include: string[],
        "archive-type": "zip",
        delivery: string
    },
    comment: string
}