// The AI model Cipher Private uses, in one place. When Anthropic retires a model, change MODEL here.
// QUICK turns extended thinking off, so these short replies and JSON answers come straight back as text.
module.exports = {
  MODEL: 'claude-sonnet-5-5',
  QUICK: { thinking: { type: 'between_tools' }, output_config: { effort: 'low' } },
  textOf: (data) => (data && Array.isArray(data.content) ? data.content.filter((b) => b.type === 'text').map((b) => b.text).join('') : ''),
};
