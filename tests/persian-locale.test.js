// Persian locale contract: preserve the upstream key shape and interpolation tokens.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import fs from 'node:fs';
import { getLocale, fallbackChain, matchLocale, toHtmlLang } from '../common/locale-registry.js';

const load = name => JSON.parse(fs.readFileSync(new URL('../frontend/locales/' + name + '.json', import.meta.url), 'utf8'));
const flatten = (v, p = '', out = new Map()) => {
    if (typeof v === 'string') out.set(p, v);
    else if (v && typeof v === 'object') for (const [k, child] of Object.entries(v)) flatten(child, p ? p + '.' + k : k, out);
    return out;
};
const tokens = v => (v.match(/\{[^{}]+\}/g) ?? []).sort();
test('Persian pack has complete key shape and preserves placeholders', () => {
    const en = flatten(load('en'));
    const fa = flatten(load('fa'));
    assert.deepEqual([...fa.keys()], [...en.keys()]);
    let translated = 0;
    for (const [key, value] of fa) {
        if (!value.trim()) continue;
        translated++;
        assert.deepEqual(tokens(value), tokens(en.get(key)), key);
    }
    assert.ok(translated >= 943, 'Persian coverage must not regress below the current beta');
});
test('Persian locale is discoverable and retains English fallback', () => {
    assert.equal(getLocale('fa').status, 'beta');
    assert.equal(toHtmlLang('fa'), 'fa-IR');
    assert.equal(matchLocale('fa-IR'), 'fa');
    assert.deepEqual(fallbackChain('fa'), ['fa', 'en']);
});

test('IP calculator is fully translated', () => {
    const en = flatten(load('en').ipcalculator);
    const fa = flatten(load('fa').ipcalculator);
    assert.deepEqual([...fa.keys()], [...en.keys()]);
    for (const [key, value] of fa) {
        assert.ok(value.trim(), key);
        assert.deepEqual(tokens(value), tokens(en.get(key)), key);
    }
});
