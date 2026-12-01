/* Load before MathJax. Local TeX rendering for presentation decks. */
window.MathJax = {
  tex: {inlineMath: [['\\(', '\\)'], ['$', '$']], displayMath: [['\\[','\\]'], ['$$','$$']], processEscapes: true},
  svg: {fontCache: 'local'},
  options: {skipHtmlTags: ['script','noscript','style','textarea','pre','code']}
};
