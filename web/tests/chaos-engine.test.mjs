import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { readFileSync } from 'node:fs';

test('Chaos owns one frame only while visible, enabled and motion-safe', () => {
  const doc = new EventTarget();
  const canvas = Object.assign(new EventTarget(), { dataset: {} });
  const motion = Object.assign(new EventTarget(), { matches: false });
  let active = true, id = 0, draws = 0;
  const frames = new Map();
  doc.body = { classList: { contains: () => active } };
  doc.documentElement = { scrollHeight: 900 };
  doc.getElementById = () => canvas;
  const win = Object.assign(new EventTarget(), { innerWidth: 360, innerHeight: 800, scrollY: 0 });
  class Renderer {
    setPixelRatio() {}
    setSize() {}
    render() { draws++; }
  }
  const source = readFileSync(new URL('../src/encore/chaos.js', import.meta.url), 'utf8');
  const mount = Function('THREE','document','window','matchMedia','requestAnimationFrame','cancelAnimationFrame',
    source.replace(/^import .*;/m, '').replace('export function', 'function') + ';return mountAtmosphere')(
      {...THREE, WebGLRenderer: Renderer}, doc, win, () => motion,
      cb => { frames.set(++id, cb); return id; }, key => frames.delete(key));
  mount(() => null);
  const check = n => assert.equal(frames.size, n);
  const change = () => doc.dispatchEvent(new Event('chaoschange'));
  change(); change(); check(1);
  const cb = frames.get(id);
  frames.clear(); cb(100);
  assert.equal(draws, 1);
  check(1);
  assert.ok(canvas.dataset.engine);
  for (const [target, key, event] of [[doc,'hidden','visibilitychange'], [motion,'matches','change']]) {
    target[key] = true; target.dispatchEvent(new Event(event)); check(0);
    target[key] = false; target.dispatchEvent(new Event(event)); check(1);
  }
  assert.equal(canvas.dispatchEvent(new Event('webglcontextlost', {cancelable:true})), false);
  check(0);
  canvas.dispatchEvent(new Event('webglcontextrestored')); check(1);
  active = false; change(); check(0);
  active = true; change(); check(1);
});
