import { evaluate } from '../core/eval.js';
import { defineBuiltin } from '../core/registry.js';
import { truthy, typeOf } from '../core/value.js';

const elements = { kind: 'Iterate', target: { kind: 'Identity' } };

function* map(input, [filter], env) {
  const output = [];
  for (const element of evaluate(elements, input, env)) {
    for (const result of evaluate(filter.node, element, filter.env)) output.push(result);
  }
  yield output;
}

function* select(input, [condition]) {
  for (const result of evaluate(condition.node, input, condition.env)) {
    if (truthy(result)) yield input;
  }
}

function isIterable(type) {
  return type === 'array' || type === 'object';
}

const selectors = {
  arrays: (type) => type === 'array',
  objects: (type) => type === 'object',
  iterables: isIterable,
  booleans: (type) => type === 'boolean',
  numbers: (type) => type === 'number',
  strings: (type) => type === 'string',
  nulls: (type) => type === 'null',
  values: (type) => type !== 'null',
  scalars: (type) => !isIterable(type),
};

for (const [name, matches] of Object.entries(selectors)) {
  defineBuiltin({
    name,
    arity: 0,
    *gen(input) {
      if (matches(typeOf(input))) yield input;
    },
  });
}

defineBuiltin({ name: 'map', arity: 1, gen: map });
defineBuiltin({ name: 'select', arity: 1, gen: select });
