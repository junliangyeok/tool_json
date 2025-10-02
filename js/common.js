/**
 * 全局替换字符串中所有匹配的内容
 * @param {string} str - 原始字符串
 * @param {string|RegExp} search - 要查找的内容（字符串或正则）
 * @param {string} replacement - 替换内容
 * @returns {string} 替换后的新字符串
 */
function replaceAll(str, search, replacement) {
  if (typeof str !== 'string') return str;
  if (search instanceof RegExp) {
    // 如果是正则，必须带全局标志 /g
    return str.replace(search, replacement);
  } else {
    // 字符串：转为全局正则
    const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); // 转义特殊字符
    const regex = new RegExp(escapedSearch, 'g');
    return str.replace(regex, replacement);
  }
}