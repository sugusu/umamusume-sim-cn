import assert from 'node:assert/strict';
import { afterEach, test } from 'node:test';
import { courseGeometry, runRaceOnce } from './dist/sim.mjs';
import { canNpcFill, customRoomOptions, pickInstance, sameTrackCourseIds, setNpcProbe } from './tools/real-race.mjs';

const hanshin1400 = 10902;
const niigata1400 = 10303;
afterEach(() => setNpcProbe());

test('NPC fallback preserves Hanshin 1400m when its practice rooms do not fill', () => {
  setNpcProbe({ bad: [610192, 610193, 610194] });
  for (const seats of [9, 12, 16]) {
    for (const roomPrefer of ['g1', 'custom']) {
      const room = pickInstance(hanshin1400, seats, { npcFill: true, roomPrefer });
      assert.equal(room.instance, 800111);
      assert.equal(room.customCourseId, hanshin1400);
      assert.equal(room.customTrackHit, true);
      assert.ok(sameTrackCourseIds(seats, { roomPrefer }).includes(hanshin1400));
    }
  }
  assert.equal(pickInstance(hanshin1400, 9).instance, 600057);
  assert.equal(canNpcFill(hanshin1400, 18), false);
  assert.equal(pickInstance(hanshin1400, 18, { npcFill: true }), null);
});

test('the room list distinguishes different courses of the same length and racecourse', () => {
  const rooms = customRoomOptions(hanshin1400);
  assert.ok(rooms.every((room) => room.courseId === hanshin1400));
  assert.ok(!rooms.some((room) => room.id === 800055));
  assert.equal(rooms.find((room) => room.id === 800111).trackHit, true);
  for (const [courseId, expectedRoom] of [[10802, 800097], [10803, 800096]]) {
    const chosen = pickInstance(courseId, 9, { npcFill: true, roomPrefer: 'custom' });
    assert.equal(chosen.instance, expectedRoom);
    assert.equal(chosen.customCourseId, courseId);
  }
});

test('Downhill Specialist can activate on Hanshin 1400m and has no downhill on Niigata 1400m', () => {
  const skill = '202172';
  const horse = {
    name: 'Fixture', speed: 1200, stamina: 1000, power: 1100, guts: 700, wisdom: 1200,
    strategy: 'SENKOU', aptDistance: 'A', aptSurface: 'A', aptStrategy: 'A', skills: [skill],
  };
  function activates(courseId) {
    return runRaceOnce({
      courseId, ground: 'good', weather: 'sunny', season: 'spring', mood: 2, laneLoss: false, umas: [horse],
    }, 1).detail[0].act.includes(skill);
  }
  assert.ok(courseGeometry(hanshin1400).slopes.some(({ slope }) => slope < 0));
  assert.equal(courseGeometry(niigata1400).slopes.some(({ slope }) => slope < 0), false);
  assert.equal(activates(hanshin1400), true);
  assert.equal(activates(niigata1400), false);
});
