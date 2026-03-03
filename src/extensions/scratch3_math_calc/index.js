'use strict';

const BlockType = require('../../extension-support/block-type');
const ArgumentType = require('../../extension-support/argument-type');
const Cast = require('../../util/cast');

/**
 * 数学计算扩展
 * 提供加、减、乘、除、绝对值、平方、开方、取整、随机数等积木
 */
class Scratch3MathCalcBlocks {
    constructor (runtime) {
        this.runtime = runtime;
    }

    /**
     * @returns {object} 扩展元数据及积木定义
     */
    getInfo () {
        return {
            id: 'mathCalc',
            name: '数学计算',
            color1: '#4C97FF',
            color2: '#4280D7',
            color3: '#3373CC',
            blocks: [
                // ── 基本四则运算 ──────────────────────────────────────
                {
                    opcode: 'add',
                    blockType: BlockType.REPORTER,
                    text: '[A] + [B]',
                    arguments: {
                        A: {type: ArgumentType.NUMBER, defaultValue: 0},
                        B: {type: ArgumentType.NUMBER, defaultValue: 0}
                    }
                },
                {
                    opcode: 'subtract',
                    blockType: BlockType.REPORTER,
                    text: '[A] - [B]',
                    arguments: {
                        A: {type: ArgumentType.NUMBER, defaultValue: 0},
                        B: {type: ArgumentType.NUMBER, defaultValue: 0}
                    }
                },
                {
                    opcode: 'multiply',
                    blockType: BlockType.REPORTER,
                    text: '[A] × [B]',
                    arguments: {
                        A: {type: ArgumentType.NUMBER, defaultValue: 0},
                        B: {type: ArgumentType.NUMBER, defaultValue: 1}
                    }
                },
                {
                    opcode: 'divide',
                    blockType: BlockType.REPORTER,
                    text: '[A] ÷ [B]',
                    arguments: {
                        A: {type: ArgumentType.NUMBER, defaultValue: 0},
                        B: {type: ArgumentType.NUMBER, defaultValue: 1}
                    }
                },

                '---', // 分隔线

                // ── 数值运算 ──────────────────────────────────────────
                {
                    opcode: 'abs',
                    blockType: BlockType.REPORTER,
                    text: '|[NUM]| 绝对值',
                    arguments: {
                        NUM: {type: ArgumentType.NUMBER, defaultValue: 0}
                    }
                },
                {
                    opcode: 'square',
                    blockType: BlockType.REPORTER,
                    text: '[NUM] 的平方',
                    arguments: {
                        NUM: {type: ArgumentType.NUMBER, defaultValue: 0}
                    }
                },
                {
                    opcode: 'sqrt',
                    blockType: BlockType.REPORTER,
                    text: '[NUM] 的开方',
                    arguments: {
                        NUM: {type: ArgumentType.NUMBER, defaultValue: 0}
                    }
                },

                '---',

                // ── 取整（多种模式） ───────────────────────────────────
                {
                    opcode: 'floor',
                    blockType: BlockType.REPORTER,
                    text: '[NUM] 向下取整',
                    arguments: {
                        NUM: {type: ArgumentType.NUMBER, defaultValue: 0}
                    }
                },
                {
                    opcode: 'ceil',
                    blockType: BlockType.REPORTER,
                    text: '[NUM] 向上取整',
                    arguments: {
                        NUM: {type: ArgumentType.NUMBER, defaultValue: 0}
                    }
                },
                {
                    opcode: 'round',
                    blockType: BlockType.REPORTER,
                    text: '[NUM] 四舍五入',
                    arguments: {
                        NUM: {type: ArgumentType.NUMBER, defaultValue: 0}
                    }
                },
                {
                    opcode: 'trunc',
                    blockType: BlockType.REPORTER,
                    text: '[NUM] 截断取整',
                    arguments: {
                        NUM: {type: ArgumentType.NUMBER, defaultValue: 0}
                    }
                },

                '---',

                // ── 随机数 ────────────────────────────────────────────
                {
                    opcode: 'randomInt',
                    blockType: BlockType.REPORTER,
                    text: '随机整数 [MIN] 到 [MAX]',
                    arguments: {
                        MIN: {type: ArgumentType.NUMBER, defaultValue: 1},
                        MAX: {type: ArgumentType.NUMBER, defaultValue: 10}
                    }
                },
                {
                    opcode: 'randomFloat',
                    blockType: BlockType.REPORTER,
                    text: '随机小数 [MIN] 到 [MAX]',
                    arguments: {
                        MIN: {type: ArgumentType.NUMBER, defaultValue: 0},
                        MAX: {type: ArgumentType.NUMBER, defaultValue: 1}
                    }
                }
            ]
        };
    }

    // ── 四则运算实现 ───────────────────────────────────────────────────

    add (args) {
        return Cast.toNumber(args.A) + Cast.toNumber(args.B);
    }

    subtract (args) {
        return Cast.toNumber(args.A) - Cast.toNumber(args.B);
    }

    multiply (args) {
        return Cast.toNumber(args.A) * Cast.toNumber(args.B);
    }

    divide (args) {
        const b = Cast.toNumber(args.B);
        if (b === 0) return Infinity;
        return Cast.toNumber(args.A) / b;
    }

    // ── 数值运算实现 ───────────────────────────────────────────────────

    abs (args) {
        return Math.abs(Cast.toNumber(args.NUM));
    }

    square (args) {
        const n = Cast.toNumber(args.NUM);
        return n * n;
    }

    sqrt (args) {
        return Math.sqrt(Cast.toNumber(args.NUM));
    }

    // ── 取整实现 ───────────────────────────────────────────────────────

    floor (args) {
        return Math.floor(Cast.toNumber(args.NUM));
    }

    ceil (args) {
        return Math.ceil(Cast.toNumber(args.NUM));
    }

    round (args) {
        return Math.round(Cast.toNumber(args.NUM));
    }

    trunc (args) {
        return Math.trunc(Cast.toNumber(args.NUM));
    }

    // ── 随机数实现 ─────────────────────────────────────────────────────

    randomInt (args) {
        const min = Math.ceil(Cast.toNumber(args.MIN));
        const max = Math.floor(Cast.toNumber(args.MAX));
        if (min > max) return min;
        return min + Math.floor(Math.random() * (max - min + 1));
    }

    randomFloat (args) {
        const min = Cast.toNumber(args.MIN);
        const max = Cast.toNumber(args.MAX);
        if (min >= max) return min;
        return Math.random() * (max - min) + min;
    }
}

module.exports = Scratch3MathCalcBlocks;
