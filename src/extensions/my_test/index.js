'use strict';

const BlockType = require('../../extension-support/block-type');
const ArgumentType = require('../../extension-support/argument-type');
const Cast = require('../../util/cast');

/**
 * 综合示例扩展
 * 演示所有主要积木类型：COMMAND / REPORTER / BOOLEAN / HAT / LOOP
 * 以及各种参数类型：STRING / NUMBER / BOOLEAN / ANGLE / COLOR / 下拉菜单
 */
class MyTestExtension {
    constructor (runtime) {
        this.runtime = runtime;

        // 内部状态
        this._counter = 0;           // 计数器（用于 REPORTER 演示）
        this._lastEvent = '';        // 最近触发的事件名（用于 HAT 演示）
        this._log = [];              // 简易日志（用于 COMMAND 演示）
    }

    // ── 扩展元数据 ──────────────────────────────────────────────────────────

    getInfo () {
        return {
            id: 'myTest',
            name: '综合示例',
            color1: '#FF6680',
            color2: '#CC3355',
            color3: '#AA1133',

            blocks: [

                // ══ 一、LABEL：分组标签（不是积木，只是标题） ══════════════
                {
                    blockType: BlockType.LABEL,
                    text: '── 命令类积木 ──'
                },

                // ── COMMAND：无返回值，执行操作 ─────────────────────────────

                /**
                 * 基础命令：在日志里记录一条消息
                 * 演示：STRING 参数
                 */
                {
                    opcode: 'logMessage',
                    blockType: BlockType.COMMAND,
                    text: '记录消息 [MSG]',
                    arguments: {
                        MSG: {
                            type: ArgumentType.STRING,
                            defaultValue: '你好世界'
                        }
                    }
                },

                /**
                 * 命令：设置计数器
                 * 演示：NUMBER 参数
                 */
                {
                    opcode: 'setCounter',
                    blockType: BlockType.COMMAND,
                    text: '设置计数器为 [VALUE]',
                    arguments: {
                        VALUE: {
                            type: ArgumentType.NUMBER,
                            defaultValue: 0
                        }
                    }
                },

                /**
                 * 命令：修改计数器
                 * 演示：下拉菜单（MENU）+ NUMBER 参数组合
                 */
                {
                    opcode: 'changeCounter',
                    blockType: BlockType.COMMAND,
                    text: '将计数器 [OP] [AMOUNT]',
                    arguments: {
                        OP: {
                            type: ArgumentType.STRING,
                            menu: 'changeOpMenu',
                            defaultValue: 'increase'
                        },
                        AMOUNT: {
                            type: ArgumentType.NUMBER,
                            defaultValue: 1
                        }
                    }
                },

                /**
                 * 命令：朝指定角度移动（演示 ANGLE 参数）
                 */
                {
                    opcode: 'moveByAngle',
                    blockType: BlockType.COMMAND,
                    text: '朝 [ANGLE] 方向移动 [STEPS] 步',
                    arguments: {
                        ANGLE: {
                            type: ArgumentType.ANGLE,
                            defaultValue: 90
                        },
                        STEPS: {
                            type: ArgumentType.NUMBER,
                            defaultValue: 10
                        }
                    }
                },

                /**
                 * 命令：打印颜色信息（演示 COLOR 参数）
                 */
                {
                    opcode: 'printColor',
                    blockType: BlockType.COMMAND,
                    text: '记录颜色 [COLOR]',
                    arguments: {
                        COLOR: {
                            type: ArgumentType.COLOR,
                            defaultValue: '#FF0000'
                        }
                    }
                },

                /**
                 * 命令：条件执行（演示 BOOLEAN 参数嵌入命令块）
                 */
                {
                    opcode: 'logIf',
                    blockType: BlockType.COMMAND,
                    text: '如果 [COND] 则记录 [MSG]',
                    arguments: {
                        COND: {
                            type: ArgumentType.BOOLEAN
                        },
                        MSG: {
                            type: ArgumentType.STRING,
                            defaultValue: '条件成立'
                        }
                    }
                },

                '---',

                // ══ 二、REPORTER：有返回值（圆角矩形） ══════════════════════
                {
                    blockType: BlockType.LABEL,
                    text: '── 报告类积木 ──'
                },

                /**
                 * REPORTER：返回当前计数器值
                 */
                {
                    opcode: 'getCounter',
                    blockType: BlockType.REPORTER,
                    text: '计数器'
                },

                /**
                 * REPORTER：格式化字符串（演示多参数）
                 */
                {
                    opcode: 'formatText',
                    blockType: BlockType.REPORTER,
                    text: '格式化 [TEMPLATE] 值= [VALUE]',
                    arguments: {
                        TEMPLATE: {
                            type: ArgumentType.STRING,
                            defaultValue: '结果是'
                        },
                        VALUE: {
                            type: ArgumentType.NUMBER,
                            defaultValue: 0
                        }
                    }
                },

                /**
                 * REPORTER：从下拉菜单选择数学常数（演示纯菜单 REPORTER）
                 */
                {
                    opcode: 'getMathConst',
                    blockType: BlockType.REPORTER,
                    text: '数学常数 [CONST]',
                    arguments: {
                        CONST: {
                            type: ArgumentType.STRING,
                            menu: 'mathConstMenu',
                            defaultValue: 'PI'
                        }
                    }
                },

                /**
                 * REPORTER：返回日志条数
                 */
                {
                    opcode: 'getLogCount',
                    blockType: BlockType.REPORTER,
                    text: '日志条数'
                },

                /**
                 * REPORTER：返回最后一条日志
                 */
                {
                    opcode: 'getLastLog',
                    blockType: BlockType.REPORTER,
                    text: '最后一条日志'
                },

                '---',

                // ══ 三、BOOLEAN：布尔判断（六边形） ═════════════════════════
                {
                    blockType: BlockType.LABEL,
                    text: '── 布尔判断积木 ──'
                },

                /**
                 * BOOLEAN：计数器是否大于阈值
                 */
                {
                    opcode: 'counterGreaterThan',
                    blockType: BlockType.BOOLEAN,
                    text: '计数器 > [THRESHOLD]',
                    arguments: {
                        THRESHOLD: {
                            type: ArgumentType.NUMBER,
                            defaultValue: 0
                        }
                    }
                },

                /**
                 * BOOLEAN：计数器是否等于目标值
                 */
                {
                    opcode: 'counterEquals',
                    blockType: BlockType.BOOLEAN,
                    text: '计数器 = [TARGET]',
                    arguments: {
                        TARGET: {
                            type: ArgumentType.NUMBER,
                            defaultValue: 0
                        }
                    }
                },

                /**
                 * BOOLEAN：字符串是否包含子串
                 */
                {
                    opcode: 'stringContains',
                    blockType: BlockType.BOOLEAN,
                    text: '[STR] 包含 [SUB]',
                    arguments: {
                        STR: {
                            type: ArgumentType.STRING,
                            defaultValue: 'hello world'
                        },
                        SUB: {
                            type: ArgumentType.STRING,
                            defaultValue: 'hello'
                        }
                    }
                },

                /**
                 * BOOLEAN：日志是否为空
                 */
                {
                    opcode: 'isLogEmpty',
                    blockType: BlockType.BOOLEAN,
                    text: '日志为空'
                },

                '---',

                // ══ 四、HAT：帽子积木（事件触发入口） ══════════════════════
                {
                    blockType: BlockType.LABEL,
                    text: '── 帽子积木 ──'
                },

                /**
                 * HAT：当计数器超过阈值时触发
                 * isEdgeActivated: true  → 轮询检测（边缘触发）
                 */
                {
                    opcode: 'whenCounterExceeds',
                    blockType: BlockType.HAT,
                    text: '当计数器超过 [THRESHOLD]',
                    isEdgeActivated: true,
                    arguments: {
                        THRESHOLD: {
                            type: ArgumentType.NUMBER,
                            defaultValue: 10
                        }
                    }
                },

                /**
                 * EVENT：由外部代码触发（不轮询）
                 * 对应 runtime.emit('MY_TEST_EVENT', ...)
                 */
                {
                    opcode: 'whenEventFired',
                    blockType: BlockType.EVENT,
                    text: '当收到事件 [EVENT_NAME]',
                    isEdgeActivated: false,
                    arguments: {
                        EVENT_NAME: {
                            type: ArgumentType.STRING,
                            defaultValue: 'myEvent'
                        }
                    }
                },

                '---',

                // ══ 五、LOOP：循环积木 ═══════════════════════════════════════
                {
                    blockType: BlockType.LABEL,
                    text: '── 循环类积木 ──'
                },

                /**
                 * LOOP：重复执行 N 次
                 * 必须返回 util.startBranch() 或 undefined 以驱动循环
                 */
                {
                    opcode: 'repeatN',
                    blockType: BlockType.LOOP,
                    text: '重复 [TIMES] 次',
                    branchCount: 1,
                    arguments: {
                        TIMES: {
                            type: ArgumentType.NUMBER,
                            defaultValue: 3
                        }
                    }
                },

                /**
                 * CONDITIONAL：条件执行（只跑一次分支，不循环）
                 * 类似内置的"如果...那么"
                 */
                {
                    opcode: 'ifThen',
                    blockType: BlockType.CONDITIONAL,
                    text: '如果 [COND] 那么',
                    branchCount: 1,
                    arguments: {
                        COND: {
                            type: ArgumentType.BOOLEAN
                        }
                    }
                },

                '---',

                // ══ 六、BUTTON：按钮（特殊操作） ════════════════════════════
                {
                    blockType: BlockType.LABEL,
                    text: '── 其他 ──'
                },

                /**
                 * 命令：清空日志
                 */
                {
                    opcode: 'clearLog',
                    blockType: BlockType.COMMAND,
                    text: '清空日志'
                },

                /**
                 * BUTTON：点击后弹出提示（演示 BUTTON 类型）
                 */
                {
                    opcode: 'showHelp',
                    blockType: BlockType.BUTTON,
                    text: '查看帮助'
                }
            ],

            // ── 菜单定义 ──────────────────────────────────────────────────

            menus: {
                /**
                 * 计数器操作方式（静态菜单）
                 * acceptReporters: false → 不允许拖入报告块替代菜单
                 */
                changeOpMenu: {
                    acceptReporters: false,
                    items: [
                        {text: '增加', value: 'increase'},
                        {text: '减少', value: 'decrease'},
                        {text: '乘以', value: 'multiply'},
                        {text: '重置为', value: 'reset'}
                    ]
                },

                /**
                 * 数学常数（静态菜单，允许拖入报告块）
                 */
                mathConstMenu: {
                    acceptReporters: true,
                    items: [
                        {text: 'π',  value: 'PI'},
                        {text: 'e',  value: 'E'},
                        {text: '√2', value: 'SQRT2'},
                        {text: '∞',  value: 'INF'}
                    ]
                }
            }
        };
    }

    // ── COMMAND 实现 ────────────────────────────────────────────────────────

    logMessage (args) {
        const msg = Cast.toString(args.MSG);
        this._log.push(msg);
        console.log(`[myTest] ${msg}`);
    }

    setCounter (args) {
        this._counter = Cast.toNumber(args.VALUE);
    }

    changeCounter (args) {
        const amount = Cast.toNumber(args.AMOUNT);
        switch (args.OP) {
        case 'increase': this._counter += amount; break;
        case 'decrease': this._counter -= amount; break;
        case 'multiply': this._counter *= amount; break;
        case 'reset':    this._counter = amount;  break;
        }
    }

    moveByAngle (args) {
        const angle = Cast.toNumber(args.ANGLE);
        const steps = Cast.toNumber(args.STEPS);
        const rad = (angle - 90) * Math.PI / 180;   // Scratch 坐标系：0° 朝右，90° 朝上
        const dx = Math.cos(rad) * steps;
        const dy = -Math.sin(rad) * steps;
        console.log(`[myTest] moveByAngle angle=${angle} steps=${steps} dx=${dx.toFixed(2)} dy=${dy.toFixed(2)}`);
    }

    printColor (args) {
        console.log(`[myTest] color=${args.COLOR}`);
    }

    logIf (args) {
        if (Cast.toBoolean(args.COND)) {
            const msg = Cast.toString(args.MSG);
            this._log.push(msg);
            console.log(`[myTest] (conditional) ${msg}`);
        }
    }

    clearLog () {
        this._log = [];
        console.log('[myTest] log cleared');
    }

    showHelp () {
        // BUTTON 类型不传入 args / util，直接在这里执行副作用
        console.log('[myTest] 帮助：这是一个综合示例扩展。');
    }

    // ── REPORTER 实现 ───────────────────────────────────────────────────────

    getCounter () {
        return this._counter;
    }

    formatText (args) {
        return `${Cast.toString(args.TEMPLATE)}: ${Cast.toNumber(args.VALUE)}`;
    }

    getMathConst (args) {
        switch (args.CONST) {
        case 'PI':    return Math.PI;
        case 'E':     return Math.E;
        case 'SQRT2': return Math.SQRT2;
        case 'INF':   return Infinity;
        default:      return 0;
        }
    }

    getLogCount () {
        return this._log.length;
    }

    getLastLog () {
        return this._log.length > 0 ? this._log[this._log.length - 1] : '';
    }

    // ── BOOLEAN 实现 ────────────────────────────────────────────────────────

    counterGreaterThan (args) {
        return this._counter > Cast.toNumber(args.THRESHOLD);
    }

    counterEquals (args) {
        return this._counter === Cast.toNumber(args.TARGET);
    }

    stringContains (args) {
        const str = Cast.toString(args.STR).toLowerCase();
        const sub = Cast.toString(args.SUB).toLowerCase();
        return str.includes(sub);
    }

    isLogEmpty () {
        return this._log.length === 0;
    }

    // ── HAT 实现 ────────────────────────────────────────────────────────────

    /**
     * isEdgeActivated HAT：每帧由运行时轮询调用
     * 返回 true 表示触发条件成立，启动下面的积木脚本
     */
    whenCounterExceeds (args) {
        return this._counter > Cast.toNumber(args.THRESHOLD);
    }

    /**
     * EVENT 类型 HAT：不需要实现函数，运行时通过 runtime.emit() 触发
     * 但如果需要过滤 event_name，可实现如下：
     */
    whenEventFired (args) {
        return this._lastEvent === Cast.toString(args.EVENT_NAME);
    }

    // ── LOOP / CONDITIONAL 实现 ─────────────────────────────────────────────

    /**
     * LOOP：重复 N 次
     * @param {object} args
     * @param {BlockUtility} util - 提供 startBranch / stackFrame 等
     */
    repeatN (args, util) {
        const times = Math.max(0, Math.round(Cast.toNumber(args.TIMES)));

        // stackFrame 在每次循环入口时保留状态
        if (typeof util.stackFrame.count === 'undefined') {
            util.stackFrame.count = 0;   // 初始化：第一次进入
        }

        if (util.stackFrame.count < times) {
            util.stackFrame.count++;
            util.startBranch(1, true);   // 参数1：分支编号；true：循环（会再次执行本块）
        }
        // count >= times 时不调用 startBranch，循环自然结束
    }

    /**
     * CONDITIONAL：如果...那么（只执行一次）
     */
    ifThen (args, util) {
        if (Cast.toBoolean(args.COND)) {
            util.startBranch(1, false);  // false：不循环
        }
    }
}

module.exports = MyTestExtension;
