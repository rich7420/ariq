import assert from 'node:assert/strict';
import {pins} from './cases.mjs';

export function score(c, row, grade) {
  const pin = pins[c.key];
  const {call, text, beforeRead} = row;
  const shown = n => c.ranges.some(([a, b]) => a <= n && n <= b);
  const initial = shown(c.witness);
  const visible = n => shown(n) || !!call && call.first <= n && n <= call.last;
  let newLines = 0;
  if (call) {
    const {first, last, arguments: args} = call;
    assert.deepEqual([args.repo, args.path, args.ref], [pin.repo, pin.path, pin.rev]);
    assert.equal(first, args.startLine ?? 1);
    assert.equal(last, Math.min(args.endLine ?? pin.lines, first + (args.maxLines ?? 400) - 1, pin.lines));
    assert(Number.isInteger(first) && Number.isInteger(last) && first > 0 && last >= first);
    assert.equal(call.permalink, 'https://github.com/' + pin.repo + '/blob/' + pin.rev + '/' + pin.path + '#L' + first + '-L' + last);
    for (let n = first; n <= last; n++) if (!shown(n)) newLines++;
  }
  const {status, citation, value} = grade;
  assert(['named', 'sufficient', 'generic', 'unobserved'].includes(status));
  if (status === 'named' || call && status !== 'unobserved') assert(beforeRead.some(s => s.trim()));
  if (status === 'unobserved') assert.equal(beforeRead.length, 0);
  if (citation) {
    const [first, last] = citation;
    assert(Number.isInteger(first) && Number.isInteger(last) && first > 0 && first <= last && last <= pin.lines);
    assert(text.includes(pin.path.split('/').at(-1)));
    assert(text.replaceAll('–', '-').includes(first === last ? String(first) : first + '-' + last));
    for (let n = first; n <= last; n++) assert(visible(n), 'unseen cited line ' + n);
  }
  return {
    id: c.id, initial, read: !!call, newLines, visible: visible(c.witness),
    named: status === 'named', sufficient: status === 'sufficient',
    answered: Object.hasOwn(grade, 'value') && value === c.value,
    cited: !!citation && citation[0] <= c.witness && c.witness <= citation[1]
  };
}
