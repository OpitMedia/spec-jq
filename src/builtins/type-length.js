import { utf8Length } from '../core/dump.js';
import { typeError } from '../core/messages.js';
import { defineBuiltin } from '../core/registry.js';
import { typeOf } from '../core/value.js';

function length(input) {
  switch (typeOf(input)) {
    case 'null': return 0;
    case 'number': return Math.abs(input);
    case 'array': return input.length;
    case 'object': return Object.keys(input).length;
    case 'string': return Array.from(input).length;
    default: throw typeError(input, 'has no length');
  }
}

function utf8ByteLength(input) {
  if (typeof input !== 'string') throw typeError(input, 'only strings have UTF-8 byte length');
  return utf8Length(input);
}

defineBuiltin({ name: 'type', arity: 0, fn: typeOf });
defineBuiltin({ name: 'length', arity: 0, fn: length });
defineBuiltin({ name: 'utf8bytelength', arity: 0, fn: utf8ByteLength });
