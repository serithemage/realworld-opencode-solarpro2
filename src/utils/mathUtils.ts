import { evaluate } from 'mathjs'

// 수학 계산 유틸리티 함수
const MathUtils = {
  // 기본 계산
  calculate: (expression: string) => {
    try {
      return evaluate(expression).toString()
    } catch (e) {
      return 'Error'
    }
  },

  // 삼각 함수
  sin: (value: string) => {
    try {
      return evaluate(`sin(${value})`).toString()
    } catch (e) {
      return 'Error'
    }
  },
  cos: (value: string) => {
    try {
      return evaluate(`cos(${value})`).toString()
    } catch (e) {
      return 'Error'
    }
  },
  tan: (value: string) => {
    try {
      return evaluate(`tan(${value})`).toString()
    } catch (e) {
      return 'Error'
    }
  },

  // 로그 함수
  log: (value: string) => {
    try {
      return evaluate(`log(${value})`).toString()
    } catch (e) {
      return 'Error'
    }
  },
  ln: (value: string) => {
    try {
      return evaluate(`ln(${value})`).toString()
    } catch (e) {
      return 'Error'
    }
  },

  // 지수 함수
  exp: (value: string) => {
    try {
      return evaluate(`exp(${value})`).toString()
    } catch (e) {
      return 'Error'
    }
  },

  // 복소수 계산
  complex: (real: string, imaginary: string) => {
    try {
      return evaluate(`${real} + ${imaginary}i`).toString()
    } catch (e) {
      return 'Error'
    }
  },

  // 프로그래밍 연산
  bitAnd: (a: string, b: string) => {
    try {
      return evaluate(`${a} & ${b}`).toString()
    } catch (e) {
      return 'Error'
    }
  },
  bitOr: (a: string, b: string) => {
    try {
      return evaluate(`${a} | ${b}`).toString()
    } catch (e) {
      return 'Error'
    }
  },
  bitXor: (a: string, b: string) => {
    try {
      return evaluate(`${a} ^ ${b}`).toString()
    } catch (e) {
      return 'Error'
    }
  },
  bitNot: (value: string) => {
    try {
      return evaluate(`~${value}`).toString()
    } catch (e) {
      return 'Error'
    }
  },

  // 진법 변환
  toBinary: (value: string) => {
    try {
      return evaluate(`baseConvert(${value}, 10, 2)`).toString()
    } catch (e) {
      return 'Error'
    }
  },
  toDecimal: (value: string) => {
    try {
      // 자동 진법 감지
      if (value.startsWith('0b')) {
        return evaluate(`baseConvert(${value}, 2, 10)`).toString()
      } else if (value.startsWith('0x')) {
        return evaluate(`baseConvert(${value}, 16, 10)`).toString()
      } else {
        return evaluate(`baseConvert(${value}, 8, 10)`).toString()
      }
    } catch (e) {
      return 'Error'
    }
  },
  toHex: (value: string) => {
    try {
      return evaluate(`baseConvert(${value}, 10, 16)`).toString()
    } catch (e) {
      return 'Error'
    }
  },

  // 통계 계산
  mean: (values: string) => {
    try {
      return evaluate(`mean([${values}])`).toString()
    } catch (e) {
      return 'Error'
    }
  },
  stdev: (values: string) => {
    try {
      return evaluate(`stdev([${values}])`).toString()
    } catch (e) {
      return 'Error'
    }
  },
  permutation: (n: string, k: string) => {
    try {
      return evaluate(`permutation(${n}, ${k})`).toString()
    } catch (e) {
      return 'Error'
    }
  },
  combination: (n: string, k: string) => {
    try {
      return evaluate(`combination(${n}, ${k})`).toString()
    } catch (e) {
      return 'Error'
    }
  },
}

export default MathUtils
