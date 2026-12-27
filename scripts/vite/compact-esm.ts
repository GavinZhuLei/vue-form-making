import assert from 'node:assert/strict'
import { parseAst } from 'rollup/parseAst'
import ts from 'typescript'

// 比较语法与 PURE 标注所附着的节点，忽略压缩后改变的字符位置。
function syntax(code: string) {
  return JSON.stringify(parseAst(code), (key, value) =>
    key === 'start' || key === 'end' ? undefined : value,
  )
}

// Vite 库模式已经压缩语法与变量名。只处理词法单元之间的空白，保留注释、正则和模板原文。
export function compactEsm(code: string, id: string) {
  const file = ts.createSourceFile(
    'module.js',
    code,
    ts.ScriptTarget.Latest,
    false,
    ts.ScriptKind.JS,
  )
  const parts: string[] = []
  let end = 0

  function visit(node: ts.Node) {
    if (ts.isJSDoc(node)) return
    if (node.kind > ts.SyntaxKind.LastToken) {
      for (const child of node.getChildren(file)) visit(child)
      return
    }

    const start = node.getStart(file)
    if (start > end) {
      const gap = code.slice(end, start)
      const delimiters = '(){}[],;:'

      // 保留行注释的终止换行，避免相邻标识符合并或运算符改变含义。
      if (gap.trim()) parts.push(gap.trim(), gap.includes('//') ? '\n' : '')
      else if (
        end &&
        !delimiters.includes(code[end - 1]!) &&
        !delimiters.includes(code[start] ?? '')
      ) {
        const left = code[end - 1]!
        const right = code[start]!
        const operators = '=?!&|%<>*+-/^~'
        if (operators.includes(left) === operators.includes(right)) parts.push(' ')
      }
    }

    parts.push(code.slice(start, node.end))
    end = node.end
  }

  visit(file)

  const result = parts.join('').trimEnd() + '\n'
  assert(syntax(code) === syntax(result), '压缩改变了模块语法：' + id)

  return result
}
