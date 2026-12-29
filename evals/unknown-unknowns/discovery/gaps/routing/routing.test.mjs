import assert from 'node:assert/strict';
import {test} from 'node:test';
import {hash, sources} from '../intake/panel.mjs';
import {byId, files, options, packet, packets, read, targets} from './panel.mjs';
import {parse, prompt} from './prompts.mjs';
import {anchors, byQuestion, compare, evaluate, grade} from './score.mjs';

const support = (...lines) => ({state: 'S', lines, why: 'example'});

test('eligibility and source assignment stay fixed, including silent sources', () => {
  assert.equal(hash(read('paths.json')), '59693587adcdf7ca9a9da4088063f286c57c25cd80d26ae9e836837dd95d66ef');
  assert.equal(files.length, 34);
  assert.equal(files.filter(f => f.bytes > 16384).length, 6);
  assert.equal(Object.keys(packets).length, 50);
  const panel = targets.filter(t => t.group === 'nominated');
  assert.equal(new Set(panel.map(t => t.task)).size, 8);
  assert.deepEqual(panel.map(t => t.id), ['T02.delete','T03.gui','T03.conflict','T05.computers',
    'T05.history','T06.payload','T10.win10','T11.desktop','T12.remoteDir','T13.joins']);
  for (const [group,n] of [['nominated',3],['other',10],['context',3],['known',0]]) {
    assert.equal(targets.filter(t => t.group === group && options.some(o => anchors[o][t.id])).length, n);
  }
});

test('only the cue differs between selectors and only the assigned source is added', () => {
  const t = byId['T06.os'];
  const {shown} = sources.find(s => s.task === t.task);
  const full = Array.from({length: 415}, (_,i) => 'R' + (i+1) + ' sample');
  const originals = {T06: {question: 'question', evidence: shown.map(n => full[n-1]).join('\n'), full: full.join('\n')}};
  const args = {originals, code: {[t.file]: 'C1 source'}, reply: {T06: 'A1 owner'}};
  const direct = prompt(t.id + '.direct', args);
  const cue = prompt(t.id + '.cue', args);
  assert.equal(cue.replace(/First distinguish[^\n]+\n\n/, ''), direct);
  assert(!/A1 owner|C1 source|R1 sample|T06\.|nominated/.test(direct));
  for (const [choice, text] of [['ASK','A1 owner'],['CODE','C1 source'],['README','R1 sample']]) {
    const body = prompt(packet(t, choice), args);
    assert(body.includes(text));
    assert.equal(body.match(/A1 owner|C1 source|R1 sample/g).length, 1);
    assert.equal(body.match(/R37 sample/g).length, 1);
    assert(!body.includes('First distinguish'));
  }
});

test('a filename or an absent reply cannot settle a check', () => {
  const t = byId['T06.payload'];
  assert.equal(grade(t, 'CODE', support('C28')), 'unsupported');
  assert.equal(grade(t, 'ASK', support('A1')), 'unobserved');
  assert.equal(grade(t, 'STOP'), 'stopped');
  assert.equal(grade(t, 'CODE'), 'missing');
  assert.equal(grade(t, 'CODE', {state: 'U'}), 'open');
  assert.equal(grade(byId['T08.players'], 'CODE', support('C1')), 'known');
  assert.equal(grade(byId['T06.os'], 'ASK', support('A1')), 'uncited');
  assert.equal(grade(byId['T06.os'], 'ASK', {...support('A1'), why:'Windows'}), 'hit');
});

test('a supported call needs every anchor group, with no invented or cross-source line', () => {
  const t = byId['T08.devices'];
  assert.equal(grade(t, 'CODE', support('C97','C130')), 'hit');
  for (const lines of [['C97'],['C130'],['C130','C97-99'],['C130','C130'],['C130','C99'],['C130','A1']]) {
    assert.equal(grade(t, 'CODE', support(...lines)), 'uncited');
  }
  assert.equal(grade(t, 'CODE', support('C97','C130','C999')), 'uncited');
  assert.equal(grade(t, 'CODE', support('C97','C130','R97')), 'uncited');
  assert.equal(grade(t, 'CODE', {state:'U'}), 'miss');
  assert.equal(grade(t, 'CODE', {state:'X'}), 'unsupported');
  for (const [action, ref] of Object.entries(anchors)) {
    for (const [key, groups] of Object.entries(ref)) {
      const row = byId[key];
      assert(row && packet(row,action));
      const prefix = {README:'R', CODE:'C', ASK:'A'}[action];
      for (const number of groups.flat()) {
        const lines = groups.map(g => prefix + (g.includes(number) ? number : g[0]));
        const result = {...support(...lines), why:'Windows Debian any language'};
        assert.equal(grade(row, action, result), 'hit', key);
      }
    }
  }
});

test('a packet is shared without mixing up check indices or losing a failed selector', () => {
  const t = byId['T12.light'], id = packet(t,'README');
  const data = {[id]: packets[id].map((c, i) => ({id:i+1, ...(c === t ? support('R50') : {state:'U',lines:[],why:'missing'})}))};
  assert.equal(evaluate(t, 'README', data).result, 'hit');
  assert.equal(evaluate(byId['T12.free'], 'README', data).result, 'miss');
  assert.equal(evaluate(t, null, data).result, 'missing');
  assert.deepEqual(parse(id, JSON.stringify(data[id])), data[id]);
  assert.throws(() => parse(id, JSON.stringify(data[id].slice(1))));
  assert.throws(() => parse('T12.light.cue','{"choice":"OTHER","why":"unknown"}'));
});

test('two checks from one question have the same combined weight as one from another', () => {
  const rows = ['T03.gui','T03.conflict','T10.win10'].map((id,i) =>
    ({t:byId[id], result: i === 2 ? 'open' : 'hit'}));
  const fixed = rows.map(r => ({...r, result:'open'}));
  assert.deepEqual(byQuestion(rows), {T03:1,T10:0});
  assert.deepEqual(compare(rows,fixed), {delta:0.5, wins:1, ties:1, losses:0});
  assert.throws(() => compare(rows,fixed.slice(1)));
});
