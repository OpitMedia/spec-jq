import { JqError } from '../core/errors.js';
import { evaluate } from '../core/eval.js';
import { describe } from '../core/messages.js';
import { defineNode, defineSyntax } from '../core/registry.js';
import { isObject } from '../core/value.js';

export function* entriesOf(value) {
  if (Array.isArray(value)) {
    yield* value.entries();
  } else if (isObject(value)) {
    for (const key of Object.keys(value)) yield [key, value[key]];
  } else {
    throw new JqError('Cannot iterate over ' + describe(value));
  }
}

defineSyntax('postfix', '[]', (parser, target) => {
  const node = { kind: 'Iterate', target };
  if (parser.accept('?')) node.optional = true;
  return node;
});

defineNode('Iterate', function* (node, input, env) {
  for (const value of evaluate(node.target, input, env)) {
    if (node.optional && !Array.isArray(value) && !isObject(value)) continue;
    for (const [, item] of entriesOf(value)) yield item;
  }
});
