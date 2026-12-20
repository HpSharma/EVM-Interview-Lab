import { test } from 'node:test'
import assert from 'node:assert/strict'
import { total } from './replay.mjs'
const a={chain:31337,block:'A',tx:'X',log:4,units:'3000000'}
const b={...a,log:5,units:'900000'}
test('an identical observation may be delivered twice',()=>{
  assert.equal(total([a,a]),3000000n)
})
test('two different transfers can occur in one transaction',()=>{
  assert.equal(total([a,b,a]),3900000n)
})
test('a local batch may contain observations from two chains',()=>{
  assert.equal(total([a,{...a,chain:31338}]),6000000n)
})
test('order and repeat count leave the result unchanged',()=>{
  assert.equal(total([b,a,a,b]),3900000n)
})
