const ArgumentType = require('../../extension-support/argument-type');
const BlockType = require('../../extension-support/block-type');

class PrintMessageExtension {
    constructor(runtime) {
        this.runtime = runtime;
    }

    /**
     * 返回扩展的基本信息
     */
    getInfo() {
        return {
            id: 'printMessage', // 扩展 ID
            name: 'Print Message', // 显示名称
            blocks: [
                {
                    opcode: 'printText', // 积木的操作码
                    blockType: BlockType.COMMAND, // 积木类型（命令块）
                    text: 'print [TEXT]', // 积木文本
                    arguments: {
                        TEXT: {
                            type: ArgumentType.STRING, // 参数类型为字符串
                            defaultValue: 'Hello, Scratch!' // 默认值
                        }
                    }
                }
            ]
        };
    }

    /**
     * 实现积木的具体逻辑
     * @param {object} args - 包含积木参数的对象
     */
    printText(args) {
        const message = args.TEXT;
        console.log(`[Print Message] ${message}`); // 输出到控制台
        // 也可以在这里添加其他逻辑，比如发送到 UI 或调用 API
    }
}

module.exports = PrintMessageExtension;