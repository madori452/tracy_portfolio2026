// 文案中 **…** 標記的片段要以主色強調：拆成 [{ text, em }]，由元件渲染成 <strong class="em">
// （不使用 v-html，文字不會被當成 HTML 解析）
export const emphasisParts = (line) =>
  line
    .split(/\*\*(.+?)\*\*/)
    .map((text, i) => ({ text, em: i % 2 === 1 }))
    .filter((p) => p.text)
