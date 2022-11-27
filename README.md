1. 进入单子目录，初始化 order 项目
```shell
iorder i
iorder init
```
此操作会在该目录下创建 order.config.json 文件
可选项：
```shell
-i  [...files]                  # include 的初始路径，不检查是否存在
-d  [file]                      # delivery 的初始路径
-b  [time=%Y-%m-%dT%H:%M:%S] # 指定起始时间，默认为此命令调用的时间
-d  [time=%Y-%m-%dT%H:%M:%S]   # 指定到期交付时间字符串
-w  [money]                 # 指定该 order 全款
```
.order文件夹下会生成一个空的 demande 文件夹和一个 order.toml 文件
- [order.config.json](#orderconfigjson)
    - [code](#code)
    - [name](#name)
    - [flow](#flow)
      - [begin](#begin)
      - [due](#due)
      - [actual](#actual)
    - [tech-tag](#tech-tag)
    - [wealth](#wealth)
      - [total](#total)
      - [paytime](#pay-time)
        - [time](#time)
        - [money](#money)

# order.config.json
此文件包含打包提交配置。
## code
项目编号
## name
项目名称，用来做默认 delivery 的文件名
## flow
工作流
### begin
开始时间
### due
最后期限
### actual
每次提交的时间（考虑到可能客户不满意需要反复修改）
## tech-tag
技术标签数组，元素可以为任何字符串，其意义通常表达一种该项目使用到的技术
## wealth
钱款
### total
总共钱款，单位为人民币（￥）
### pay-time
结得款项的时间（time）以及金额（money）数组
#### time
结款时间
### money
结款金额，单位为人民币（￥）
## omk
打包输出配置，输出为一个压缩文件。输出方式通过字符串指定
### include
所要打包的路径字符串数组，默认为空
### delivery
输出的 Archive 文件名（包括路径）
### archive_type
指示压缩方式，默认为 zip