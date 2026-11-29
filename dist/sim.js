var UmaSim = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/sim.ts
  var sim_exports = {};
  __export(sim_exports, {
    courseGeometry: () => courseGeometry,
    listCourses: () => listCourses,
    normStrategy: () => normStrategy,
    runRaceOnce: () => runRaceOnce,
    runSim: () => runSim
  });

  // src/stub-assert.ts
  function assertOk(v, msg) {
    if (!v) throw new Error(typeof msg === "string" ? msg : "assertion failed");
  }
  var strict = assertOk;
  strict.ok = assertOk;
  strict.equal = (a, b, m) => assertOk(a == b, m);
  strict.deepEqual = (a, b, m) => assertOk(a === b, m);

  // vendor/data/course_data.json
  var course_data_default = { "10101": { corners: [{ length: 275, start: 400 }, { length: 259, start: 675 }], course: 1, courseSetStatus: [], distance: 1200, distanceType: 1, finishTimeMax: 71e4, finishTimeMin: 675e3, laneMax: 13500, raceTrackId: 10001, slopes: [], straights: [{ end: 400, frontType: 2, start: 0 }, { end: 1200, frontType: 1, start: 934 }], surface: 1, turn: 1 }, "10102": { corners: [{ length: 275, start: 150 }, { length: 275, start: 700 }, { length: 259, start: 975 }], course: 1, courseSetStatus: [], distance: 1500, distanceType: 2, finishTimeMax: 95e4, finishTimeMin: 879e3, laneMax: 13500, raceTrackId: 10001, slopes: [], straights: [{ end: 700, frontType: 2, start: 425 }, { end: 1500, frontType: 1, start: 1234 }], surface: 1, turn: 1 }, "10103": { corners: [{ length: 275, start: 175 }, { length: 275, start: 450 }, { length: 275, start: 1e3 }, { length: 259, start: 1275 }], course: 1, courseSetStatus: [], distance: 1800, distanceType: 2, finishTimeMax: 11e5, finishTimeMin: 1044e3, laneMax: 13500, raceTrackId: 10001, slopes: [], straights: [{ end: 175, frontType: 1, start: 0 }, { end: 1e3, frontType: 2, start: 725 }, { end: 1800, frontType: 1, start: 1534 }], surface: 1, turn: 1 }, "10104": { corners: [{ length: 275, start: 375 }, { length: 275, start: 650 }, { length: 275, start: 1200 }, { length: 259, start: 1475 }], course: 1, courseSetStatus: [3], distance: 2e3, distanceType: 3, finishTimeMax: 123e4, finishTimeMin: 1171e3, laneMax: 13500, raceTrackId: 10001, slopes: [], straights: [{ end: 375, frontType: 1, start: 0 }, { end: 1200, frontType: 2, start: 925 }, { end: 2e3, frontType: 1, start: 1734 }], surface: 1, turn: 1 }, "10105": { corners: [{ length: 275, start: 175 }, { length: 275, start: 450 }, { length: 275, start: 975 }, { length: 275, start: 1250 }, { length: 275, start: 1800 }, { length: 259, start: 2075 }], course: 1, courseSetStatus: [2], distance: 2600, distanceType: 4, finishTimeMax: 165e4, finishTimeMin: 1576e3, laneMax: 13500, raceTrackId: 10001, slopes: [], straights: [{ end: 175, frontType: 2, start: 0 }, { end: 975, frontType: 1, start: 725 }, { end: 1800, frontType: 2, start: 1525 }, { end: 2600, frontType: 1, start: 2334 }], surface: 1, turn: 1 }, "10106": { corners: [{ length: 230, start: 280 }, { length: 226, start: 510 }], course: 1, courseSetStatus: [], distance: 1e3, distanceType: 1, finishTimeMax: 63e4, finishTimeMin: 574e3, laneMax: 11e3, raceTrackId: 10001, slopes: [], straights: [{ end: 280, frontType: 2, start: 0 }, { end: 1e3, frontType: 1, start: 736 }], surface: 2, turn: 1 }, "10107": { corners: [{ length: 230, start: 240 }, { length: 230, start: 470 }, { length: 230, start: 980 }, { length: 226, start: 1210 }], course: 1, courseSetStatus: [1], distance: 1700, distanceType: 2, finishTimeMax: 113e4, finishTimeMin: 1014e3, laneMax: 11e3, raceTrackId: 10001, slopes: [], straights: [{ end: 240, frontType: 1, start: 0 }, { end: 980, frontType: 2, start: 700 }, { end: 1700, frontType: 1, start: 1436 }], surface: 2, turn: 1 }, "10108": { corners: [{ length: 230, start: 200 }, { length: 230, start: 430 }, { length: 230, start: 940 }, { length: 230, start: 1170 }, { length: 230, start: 1680 }, { length: 226, start: 1910 }], course: 1, courseSetStatus: [], distance: 2400, distanceType: 3, finishTimeMax: 156e4, finishTimeMin: 1491e3, laneMax: 11e3, raceTrackId: 10001, slopes: [], straights: [{ end: 200, frontType: 2, start: 0 }, { end: 940, frontType: 1, start: 660 }, { end: 1680, frontType: 2, start: 1408 }, { end: 2400, frontType: 1, start: 2136 }], surface: 2, turn: 1 }, "10201": { corners: [{ length: 220, start: 310 }, { length: 208, start: 530 }], course: 1, courseSetStatus: [], distance: 1e3, distanceType: 1, finishTimeMax: 57e4, finishTimeMin: 547e3, laneMax: 14700, raceTrackId: 10002, slopes: [{ length: 555, slope: 1e4, start: 0 }], straights: [{ end: 310, frontType: 2, start: 0 }, { end: 1e3, frontType: 1, start: 738 }], surface: 1, turn: 1 }, "10202": { corners: [{ length: 220, start: 510 }, { length: 208, start: 730 }], course: 1, courseSetStatus: [], distance: 1200, distanceType: 1, finishTimeMax: 71e4, finishTimeMin: 675e3, laneMax: 14700, raceTrackId: 10002, slopes: [{ length: 755, slope: 1e4, start: 0 }], straights: [{ end: 510, frontType: 2, start: 0 }, { end: 1200, frontType: 1, start: 938 }], surface: 1, turn: 1 }, "10203": { corners: [{ length: 220, start: 320 }, { length: 220, start: 540 }, { length: 220, start: 1110 }, { length: 208, start: 1330 }], course: 1, courseSetStatus: [3], distance: 1800, distanceType: 2, finishTimeMax: 11e5, finishTimeMin: 1044e3, laneMax: 14700, raceTrackId: 10002, slopes: [{ length: 200, slope: -1e4, start: 220 }, { length: 720, slope: 1e4, start: 665 }], straights: [{ end: 320, frontType: 1, start: 0 }, { end: 1110, frontType: 2, start: 760 }, { end: 1800, frontType: 1, start: 1538 }], surface: 1, turn: 1 }, "10204": { corners: [{ length: 220, start: 520 }, { length: 220, start: 740 }, { length: 220, start: 1310 }, { length: 208, start: 1530 }], course: 1, courseSetStatus: [1], distance: 2e3, distanceType: 3, finishTimeMax: 123e4, finishTimeMin: 1171e3, laneMax: 14700, raceTrackId: 10002, slopes: [{ length: 200, slope: -1e4, start: 420 }, { length: 720, slope: 1e4, start: 865 }], straights: [{ end: 520, frontType: 1, start: 0 }, { end: 1310, frontType: 2, start: 960 }, { end: 2e3, frontType: 1, start: 1738 }], surface: 1, turn: 1 }, "10205": { corners: [{ length: 240, start: 260 }, { length: 230, start: 500 }, { length: 220, start: 1120 }, { length: 220, start: 1340 }, { length: 220, start: 1910 }, { length: 208, start: 2130 }], course: 1, courseSetStatus: [2], distance: 2600, distanceType: 4, finishTimeMax: 165e4, finishTimeMin: 1576e3, laneMax: 14700, raceTrackId: 10002, slopes: [{ length: 495, slope: 1e4, start: 0 }, { length: 200, slope: -1e4, start: 970 }, { length: 720, slope: 1e4, start: 1425 }], straights: [{ end: 260, frontType: 2, start: 0 }, { end: 1120, frontType: 1, start: 730 }, { end: 1910, frontType: 2, start: 1560 }, { end: 2600, frontType: 1, start: 2338 }], surface: 1, turn: 1 }, "10206": { corners: [{ length: 190, start: 370 }, { length: 180, start: 560 }], course: 1, courseSetStatus: [], distance: 1e3, distanceType: 1, finishTimeMax: 63e4, finishTimeMin: 574e3, laneMax: 11e3, raceTrackId: 10002, slopes: [], straights: [{ end: 370, frontType: 2, start: 0 }, { end: 1e3, frontType: 1, start: 740 }], surface: 2, turn: 1 }, "10207": { corners: [{ length: 190, start: 350 }, { length: 190, start: 540 }, { length: 190, start: 1070 }, { length: 180, start: 1260 }], course: 1, courseSetStatus: [], distance: 1700, distanceType: 2, finishTimeMax: 113e4, finishTimeMin: 1014e3, laneMax: 11e3, raceTrackId: 10002, slopes: [{ length: 340, slope: -1e4, start: 275 }, { length: 670, slope: 1e4, start: 615 }], straights: [{ end: 350, frontType: 1, start: 0 }, { end: 1070, frontType: 2, start: 730 }, { end: 1700, frontType: 1, start: 1440 }], surface: 2, turn: 1 }, "10208": { corners: [{ length: 190, start: 292 }, { length: 190, start: 482 }, { length: 190, start: 1040 }, { length: 190, start: 1230 }, { length: 190, start: 1770 }, { length: 180, start: 1960 }], course: 1, courseSetStatus: [2], distance: 2400, distanceType: 3, finishTimeMax: 156e4, finishTimeMin: 1491e3, laneMax: 11e3, raceTrackId: 10002, slopes: [], straights: [{ end: 292, frontType: 2, start: 0 }, { end: 1040, frontType: 1, start: 672 }, { end: 1770, frontType: 2, start: 1420 }, { end: 2400, frontType: 1, start: 2140 }], surface: 2, turn: 1 }, "10301": { corners: [], course: 1, courseSetStatus: [3], distance: 1e3, distanceType: 1, finishTimeMax: 57e4, finishTimeMin: 547e3, laneMax: 23500, raceTrackId: 10003, slopes: [{ length: 240, slope: 1e4, start: 0 }, { length: 60, slope: -1e4, start: 240 }], straights: [{ end: 1e3, frontType: 1, start: 0 }], surface: 1, turn: 4 }, "10302": { corners: [{ length: 200, start: 450 }, { length: 192, start: 650 }], course: 2, courseSetStatus: [], distance: 1200, distanceType: 1, finishTimeMax: 71e4, finishTimeMin: 675e3, laneMax: 13500, raceTrackId: 10003, slopes: [], straights: [{ end: 450, frontType: 2, start: 0 }, { end: 1200, frontType: 1, start: 842 }], surface: 1, turn: 2 }, "10303": { corners: [{ length: 200, start: 650 }, { length: 192, start: 850 }], course: 2, courseSetStatus: [], distance: 1400, distanceType: 1, finishTimeMax: 84e4, finishTimeMin: 8e5, laneMax: 13500, raceTrackId: 10003, slopes: [], straights: [{ end: 650, frontType: 2, start: 0 }, { end: 1400, frontType: 1, start: 1042 }], surface: 1, turn: 2 }, "10304": { corners: [{ length: 200, start: 550 }, { length: 192, start: 750 }], course: 3, courseSetStatus: [], distance: 1600, distanceType: 2, finishTimeMax: 95e4, finishTimeMin: 908e3, laneMax: 13500, raceTrackId: 10003, slopes: [{ length: 350, slope: 1e4, start: 250 }, { length: 300, slope: -15e3, start: 600 }], straights: [{ end: 550, frontType: 2, start: 0 }, { end: 1600, frontType: 1, start: 942 }], surface: 1, turn: 2 }, "10305": { corners: [{ length: 200, start: 750 }, { length: 192, start: 950 }], course: 3, courseSetStatus: [3], distance: 1800, distanceType: 2, finishTimeMax: 11e5, finishTimeMin: 1044e3, laneMax: 13500, raceTrackId: 10003, slopes: [{ length: 350, slope: 1e4, start: 450 }, { length: 300, slope: -15e3, start: 800 }], straights: [{ end: 750, frontType: 2, start: 0 }, { end: 1800, frontType: 1, start: 1142 }], surface: 1, turn: 2 }, "10306": { corners: [{ length: 200, start: 420 }, { length: 200, start: 620 }, { length: 200, start: 1250 }, { length: 192, start: 1450 }], course: 2, courseSetStatus: [2, 3], distance: 2e3, distanceType: 3, finishTimeMax: 123e4, finishTimeMin: 1171e3, laneMax: 13500, raceTrackId: 10003, slopes: [], straights: [{ end: 420, frontType: 1, start: 0 }, { end: 1250, frontType: 2, start: 820 }, { end: 2e3, frontType: 1, start: 1642 }], surface: 1, turn: 2 }, "10307": { corners: [{ length: 200, start: 950 }, { length: 192, start: 1150 }], course: 3, courseSetStatus: [2, 3], distance: 2e3, distanceType: 3, finishTimeMax: 123e4, finishTimeMin: 1171e3, laneMax: 13500, raceTrackId: 10003, slopes: [{ length: 350, slope: 1e4, start: 650 }, { length: 300, slope: -15e3, start: 1e3 }], straights: [{ end: 950, frontType: 2, start: 0 }, { end: 2e3, frontType: 1, start: 1342 }], surface: 1, turn: 2 }, "10308": { corners: [{ length: 200, start: 650 }, { length: 200, start: 850 }, { length: 200, start: 1450 }, { length: 192, start: 1650 }], course: 2, courseSetStatus: [1], distance: 2200, distanceType: 3, finishTimeMax: 135e4, finishTimeMin: 1302e3, laneMax: 13500, raceTrackId: 10003, slopes: [], straights: [{ end: 650, frontType: 1, start: 0 }, { end: 1450, frontType: 2, start: 1050 }, { end: 2200, frontType: 1, start: 1842 }], surface: 1, turn: 2 }, "10309": { corners: [{ length: 200, start: 810 }, { length: 200, start: 1010 }, { length: 200, start: 1650 }, { length: 192, start: 1850 }], course: 2, courseSetStatus: [], distance: 2400, distanceType: 3, finishTimeMax: 149e4, finishTimeMin: 1416e3, laneMax: 13500, raceTrackId: 10003, slopes: [], straights: [{ end: 810, frontType: 1, start: 0 }, { end: 1650, frontType: 2, start: 1210 }, { end: 2400, frontType: 1, start: 2042 }], surface: 1, turn: 2 }, "10310": { corners: [{ length: 160, start: 540 }, { length: 147, start: 700 }], course: 1, courseSetStatus: [], distance: 1200, distanceType: 1, finishTimeMax: 77e4, finishTimeMin: 69e4, laneMax: 11e3, raceTrackId: 10003, slopes: [], straights: [{ end: 540, frontType: 2, start: 0 }, { end: 1200, frontType: 1, start: 847 }], surface: 2, turn: 2 }, "10311": { corners: [{ length: 160, start: 400 }, { length: 160, start: 560 }, { length: 160, start: 1140 }, { length: 147, start: 1300 }], course: 1, courseSetStatus: [5], distance: 1800, distanceType: 2, finishTimeMax: 118e4, finishTimeMin: 1081e3, laneMax: 11e3, raceTrackId: 10003, slopes: [], straights: [{ end: 400, frontType: 1, start: 0 }, { end: 1140, frontType: 2, start: 720 }, { end: 1800, frontType: 1, start: 1447 }], surface: 2, turn: 2 }, "10312": { corners: [{ length: 160, start: 380 }, { length: 160, start: 540 }, { length: 160, start: 1120 }, { length: 160, start: 1280 }, { length: 160, start: 1850 }, { length: 160, start: 2010 }], course: 1, courseSetStatus: [], distance: 2500, distanceType: 4, finishTimeMax: 164e4, finishTimeMin: 1591e3, laneMax: 11e3, raceTrackId: 10003, slopes: [], straights: [{ end: 380, frontType: 2, start: 0 }, { end: 1120, frontType: 1, start: 700 }, { end: 1850, frontType: 2, start: 1440 }, { end: 2500, frontType: 1, start: 2170 }], surface: 2, turn: 2 }, "10401": { corners: [{ length: 300, start: 420 }, { length: 188, start: 720 }], course: 1, courseSetStatus: [], distance: 1200, distanceType: 1, finishTimeMax: 71e4, finishTimeMin: 675e3, laneMax: 13e3, raceTrackId: 10004, slopes: [{ length: 100, slope: 15e3, start: 180 }], straights: [{ end: 420, frontType: 2, start: 0 }, { end: 1200, frontType: 1, start: 908 }], surface: 1, turn: 1 }, "10402": { corners: [{ length: 200, start: 330 }, { length: 200, start: 530 }, { length: 300, start: 1020 }, { length: 188, start: 1320 }], course: 1, courseSetStatus: [2], distance: 1800, distanceType: 2, finishTimeMax: 11e5, finishTimeMin: 1044e3, laneMax: 13e3, raceTrackId: 10004, slopes: [{ length: 100, slope: 15e3, start: 780 }], straights: [{ end: 330, frontType: 1, start: 0 }, { end: 1020, frontType: 2, start: 730 }, { end: 1800, frontType: 1, start: 1508 }], surface: 1, turn: 1 }, "10403": { corners: [{ length: 200, start: 530 }, { length: 200, start: 730 }, { length: 300, start: 1220 }, { length: 188, start: 1520 }], course: 1, courseSetStatus: [2], distance: 2e3, distanceType: 3, finishTimeMax: 123e4, finishTimeMin: 1171e3, laneMax: 13e3, raceTrackId: 10004, slopes: [{ length: 100, slope: 15e3, start: 980 }], straights: [{ end: 530, frontType: 1, start: 0 }, { end: 1220, frontType: 2, start: 930 }, { end: 2e3, frontType: 1, start: 1708 }], surface: 1, turn: 1 }, "10404": { corners: [{ length: 300, start: 220 }, { length: 200, start: 520 }, { length: 200, start: 1130 }, { length: 200, start: 1330 }, { length: 300, start: 1820 }, { length: 188, start: 2120 }], course: 1, courseSetStatus: [], distance: 2600, distanceType: 4, finishTimeMax: 165e4, finishTimeMin: 1576e3, laneMax: 13e3, raceTrackId: 10004, slopes: [{ length: 80, slope: 15e3, start: 0 }, { length: 100, slope: 15e3, start: 1580 }], straights: [{ end: 220, frontType: 2, start: 0 }, { end: 1130, frontType: 1, start: 720 }, { end: 1820, frontType: 2, start: 1530 }, { end: 2600, frontType: 1, start: 2308 }], surface: 1, turn: 1 }, "10405": { corners: [{ length: 210, start: 500 }, { length: 145, start: 710 }], course: 1, courseSetStatus: [], distance: 1150, distanceType: 1, finishTimeMax: 72e4, finishTimeMin: 666e3, laneMax: 11500, raceTrackId: 10004, slopes: [], straights: [{ end: 500, frontType: 2, start: 0 }, { end: 1150, frontType: 1, start: 855 }], surface: 2, turn: 1 }, "10406": { corners: [{ length: 170, start: 360 }, { length: 170, start: 530 }, { length: 210, start: 1050 }, { length: 145, start: 1260 }], course: 1, courseSetStatus: [3], distance: 1700, distanceType: 2, finishTimeMax: 113e4, finishTimeMin: 1014e3, laneMax: 11500, raceTrackId: 10004, slopes: [{ length: 320, slope: -1e4, start: 285 }], straights: [{ end: 360, frontType: 1, start: 0 }, { end: 1050, frontType: 2, start: 700 }, { end: 1700, frontType: 1, start: 1405 }], surface: 2, turn: 1 }, "10407": { corners: [{ length: 210, start: 310 }, { length: 160, start: 520 }, { length: 170, start: 1060 }, { length: 170, start: 1230 }, { length: 210, start: 1750 }, { length: 145, start: 1960 }], course: 1, courseSetStatus: [2], distance: 2400, distanceType: 3, finishTimeMax: 156e4, finishTimeMin: 1491e3, laneMax: 11500, raceTrackId: 10004, slopes: [], straights: [{ end: 310, frontType: 2, start: 0 }, { end: 1060, frontType: 1, start: 680 }, { end: 1750, frontType: 2, start: 1400 }, { end: 2400, frontType: 1, start: 2105 }], surface: 2, turn: 1 }, "10501": { corners: [{ length: 350, start: 300 }, { length: 240, start: 650 }], course: 3, courseSetStatus: [], distance: 1200, distanceType: 1, finishTimeMax: 71e4, finishTimeMin: 675e3, laneMax: 12e3, raceTrackId: 10005, slopes: [{ length: 200, slope: -15e3, start: 0 }, { length: 110, slope: 2e4, start: 1025 }], straights: [{ end: 1200, frontType: 1, start: 890 }], surface: 1, turn: 1 }, "10502": { corners: [{ length: 450, start: 50 }, { length: 350, start: 700 }, { length: 240, start: 1050 }], course: 3, courseSetStatus: [3], distance: 1600, distanceType: 2, finishTimeMax: 95e4, finishTimeMin: 908e3, laneMax: 12e3, raceTrackId: 10005, slopes: [{ length: 300, slope: -15e3, start: 300 }, { length: 110, slope: 2e4, start: 1425 }], straights: [{ end: 1600, frontType: 1, start: 1290 }], surface: 1, turn: 1 }, "10503": { corners: [{ length: 250, start: 175 }, { length: 250, start: 425 }, { length: 250, start: 1e3 }, { length: 240, start: 1250 }], course: 2, courseSetStatus: [], distance: 1800, distanceType: 2, finishTimeMax: 11e5, finishTimeMin: 1044e3, laneMax: 12e3, raceTrackId: 10005, slopes: [{ length: 35, slope: 2e4, start: 1 }, { length: 200, slope: 15e3, start: 125 }, { length: 400, slope: -15e3, start: 425 }, { length: 110, slope: 2e4, start: 1625 }], straights: [{ end: 175, frontType: 1, start: 0 }, { end: 1e3, frontType: 2, start: 675 }, { end: 1800, frontType: 1, start: 1490 }], surface: 1, turn: 1 }, "10504": { corners: [{ length: 250, start: 375 }, { length: 250, start: 625 }, { length: 250, start: 1200 }, { length: 240, start: 1450 }], course: 2, courseSetStatus: [1], distance: 2e3, distanceType: 3, finishTimeMax: 123e4, finishTimeMin: 1171e3, laneMax: 12e3, raceTrackId: 10005, slopes: [{ length: 110, slope: 2e4, start: 125 }, { length: 200, slope: 15e3, start: 325 }, { length: 400, slope: -15e3, start: 625 }, { length: 110, slope: 2e4, start: 1825 }], straights: [{ end: 375, frontType: 1, start: 0 }, { end: 1200, frontType: 2, start: 875 }, { end: 2e3, frontType: 1, start: 1690 }], surface: 1, turn: 1 }, "10505": { corners: [{ length: 247, start: 403 }, { length: 450, start: 650 }, { length: 350, start: 1300 }, { length: 240, start: 1650 }], course: 3, courseSetStatus: [2, 4], distance: 2200, distanceType: 3, finishTimeMax: 135e4, finishTimeMin: 1302e3, laneMax: 12e3, raceTrackId: 10005, slopes: [{ length: 110, slope: 2e4, start: 153 }, { length: 200, slope: 15e3, start: 353 }, { length: 300, slope: -15e3, start: 900 }, { length: 110, slope: 2e4, start: 2025 }], straights: [{ end: 403, frontType: 1, start: 0 }, { end: 2200, frontType: 1, start: 1890 }], surface: 1, turn: 1 }, "10506": { corners: [{ length: 146, start: 100 }, { length: 250, start: 246 }, { length: 250, start: 875 }, { length: 250, start: 1125 }, { length: 250, start: 1700 }, { length: 240, start: 1950 }], course: 2, courseSetStatus: [2, 4], distance: 2500, distanceType: 4, finishTimeMax: 157e4, finishTimeMin: 1487e3, laneMax: 12e3, raceTrackId: 10005, slopes: [{ length: 110, slope: 2e4, start: 621 }, { length: 200, slope: 15e3, start: 825 }, { length: 400, slope: -15e3, start: 1125 }, { length: 110, slope: 2e4, start: 2325 }], straights: [{ end: 875, frontType: 1, start: 496 }, { end: 1700, frontType: 2, start: 1375 }, { end: 2500, frontType: 1, start: 2190 }], surface: 1, turn: 1 }, "10507": { corners: [{ length: 250, start: 290 }, { length: 250, start: 540 }, { length: 250, start: 1115 }, { length: 250, start: 1365 }, { length: 250, start: 1975 }, { length: 250, start: 2225 }, { length: 250, start: 2800 }, { length: 240, start: 3050 }], course: 2, courseSetStatus: [2], distance: 3600, distanceType: 4, finishTimeMax: 227e4, finishTimeMin: 2231e3, laneMax: 12e3, raceTrackId: 10005, slopes: [{ length: 110, slope: 2e4, start: 40 }, { length: 200, slope: 15e3, start: 240 }, { length: 400, slope: -15e3, start: 540 }, { length: 110, slope: 2e4, start: 1740 }, { length: 200, slope: 15e3, start: 1925 }, { length: 400, slope: -15e3, start: 2225 }, { length: 110, slope: 2e4, start: 3425 }], straights: [{ end: 290, frontType: 1, start: 0 }, { end: 1115, frontType: 2, start: 790 }, { end: 1975, frontType: 1, start: 1615 }, { end: 2800, frontType: 2, start: 2475 }, { end: 3600, frontType: 1, start: 3290 }], surface: 1, turn: 1 }, "10508": { corners: [{ length: 200, start: 500 }, { length: 192, start: 700 }], course: 1, courseSetStatus: [3], distance: 1200, distanceType: 1, finishTimeMax: 77e4, finishTimeMin: 69e4, laneMax: 12e3, raceTrackId: 10005, slopes: [{ length: 175, slope: -15e3, start: 175 }, { length: 175, slope: 15e3, start: 1e3 }], straights: [{ end: 500, frontType: 2, start: 0 }, { end: 1200, frontType: 1, start: 892 }], surface: 2, turn: 1 }, "10509": { corners: [{ length: 200, start: 350 }, { length: 200, start: 550 }, { length: 200, start: 1100 }, { length: 192, start: 1300 }], course: 1, courseSetStatus: [3], distance: 1800, distanceType: 2, finishTimeMax: 118e4, finishTimeMin: 1081e3, laneMax: 12e3, raceTrackId: 10005, slopes: [{ length: 175, slope: 15e3, start: 100 }, { length: 175, slope: 1e4, start: 350 }, { length: 175, slope: -15e3, start: 775 }, { length: 175, slope: 15e3, start: 1600 }], straights: [{ end: 350, frontType: 1, start: 0 }, { end: 1100, frontType: 1, start: 750 }, { end: 1800, frontType: 1, start: 1492 }], surface: 2, turn: 1 }, "10510": { corners: [{ length: 200, start: 200 }, { length: 200, start: 400 }, { length: 200, start: 950 }, { length: 200, start: 1150 }, { length: 200, start: 1700 }, { length: 192, start: 1900 }], course: 1, courseSetStatus: [2], distance: 2400, distanceType: 3, finishTimeMax: 156e4, finishTimeMin: 1491e3, laneMax: 12e3, raceTrackId: 10005, slopes: [], straights: [{ end: 200, frontType: 2, start: 0 }, { end: 950, frontType: 1, start: 600 }, { end: 1700, frontType: 2, start: 1350 }, { end: 2400, frontType: 1, start: 2092 }], surface: 2, turn: 1 }, "10511": { corners: [{ length: 200, start: 300 }, { length: 200, start: 500 }, { length: 200, start: 1050 }, { length: 200, start: 1250 }, { length: 200, start: 1800 }, { length: 192, start: 2e3 }], course: 1, courseSetStatus: [], distance: 2500, distanceType: 4, finishTimeMax: 164e4, finishTimeMin: 1591e3, laneMax: 12e3, raceTrackId: 10005, slopes: [], straights: [{ end: 300, frontType: 2, start: 0 }, { end: 1050, frontType: 1, start: 700 }, { end: 1800, frontType: 2, start: 1450 }, { end: 2500, frontType: 1, start: 2192 }], surface: 2, turn: 1 }, "10601": { corners: [{ length: 275, start: 350 }, { length: 250, start: 625 }], course: 1, courseSetStatus: [2, 3], distance: 1400, distanceType: 1, finishTimeMax: 84e4, finishTimeMin: 8e5, laneMax: 15e3, raceTrackId: 10006, slopes: [{ length: 75, slope: 2e4, start: 125 }, { length: 250, slope: -15e3, start: 250 }, { length: 150, slope: 15e3, start: 950 }], straights: [{ end: 350, frontType: 2, start: 0 }, { end: 1400, frontType: 1, start: 875 }], surface: 1, turn: 2 }, "10602": { corners: [{ length: 275, start: 550 }, { length: 250, start: 825 }], course: 1, courseSetStatus: [2, 4], distance: 1600, distanceType: 2, finishTimeMax: 95e4, finishTimeMin: 908e3, laneMax: 15e3, raceTrackId: 10006, slopes: [{ length: 75, slope: 2e4, start: 325 }, { length: 250, slope: -15e3, start: 450 }, { length: 150, slope: 15e3, start: 1150 }], straights: [{ end: 550, frontType: 2, start: 0 }, { end: 1600, frontType: 1, start: 1075 }], surface: 1, turn: 2 }, "10603": { corners: [{ length: 250, start: 75 }, { length: 275, start: 750 }, { length: 250, start: 1025 }], course: 1, courseSetStatus: [1], distance: 1800, distanceType: 2, finishTimeMax: 11e5, finishTimeMin: 1044e3, laneMax: 15e3, raceTrackId: 10006, slopes: [{ length: 75, slope: 2e4, start: 525 }, { length: 250, slope: -15e3, start: 650 }, { length: 150, slope: 15e3, start: 1350 }], straights: [{ end: 750, frontType: 2, start: 325 }, { end: 1800, frontType: 1, start: 1275 }], surface: 1, turn: 2 }, "10604": { corners: [{ length: 200, start: 200 }, { length: 275, start: 950 }, { length: 250, start: 1225 }], course: 1, courseSetStatus: [], distance: 2e3, distanceType: 3, finishTimeMax: 123e4, finishTimeMin: 1171e3, laneMax: 15e3, raceTrackId: 10006, slopes: [{ length: 75, slope: 2e4, start: 725 }, { length: 250, slope: -15e3, start: 850 }, { length: 150, slope: 15e3, start: 1550 }], straights: [{ end: 950, frontType: 2, start: 400 }, { end: 2e3, frontType: 1, start: 1475 }], surface: 1, turn: 2 }, "10605": { corners: [{ length: 250, start: 225 }, { length: 325, start: 475 }, { length: 275, start: 1250 }, { length: 250, start: 1525 }], course: 1, courseSetStatus: [3], distance: 2300, distanceType: 3, finishTimeMax: 143e4, finishTimeMin: 1393e3, laneMax: 15e3, raceTrackId: 10006, slopes: [{ length: 75, slope: 2e4, start: 1025 }, { length: 250, slope: -15e3, start: 1150 }, { length: 150, slope: 15e3, start: 1850 }], straights: [{ end: 225, frontType: 1, start: 0 }, { end: 1250, frontType: 2, start: 800 }, { end: 2300, frontType: 1, start: 1775 }], surface: 1, turn: 2 }, "10606": { corners: [{ length: 250, start: 325 }, { length: 325, start: 575 }, { length: 275, start: 1350 }, { length: 250, start: 1625 }], course: 1, courseSetStatus: [], distance: 2400, distanceType: 3, finishTimeMax: 149e4, finishTimeMin: 1416e3, laneMax: 15e3, raceTrackId: 10006, slopes: [{ length: 40, slope: 15e3, start: 0 }, { length: 75, slope: 2e4, start: 1125 }, { length: 250, slope: -15e3, start: 1250 }, { length: 150, slope: 15e3, start: 1950 }], straights: [{ end: 325, frontType: 1, start: 0 }, { end: 1350, frontType: 2, start: 900 }, { end: 2400, frontType: 1, start: 1875 }], surface: 1, turn: 2 }, "10607": { corners: [{ length: 250, start: 425 }, { length: 325, start: 675 }, { length: 275, start: 1450 }, { length: 250, start: 1725 }], course: 1, courseSetStatus: [2], distance: 2500, distanceType: 4, finishTimeMax: 157e4, finishTimeMin: 1487e3, laneMax: 15e3, raceTrackId: 10006, slopes: [{ length: 140, slope: 15e3, start: 0 }, { length: 75, slope: 2e4, start: 1225 }, { length: 250, slope: -15e3, start: 1350 }, { length: 150, slope: 15e3, start: 2050 }], straights: [{ end: 425, frontType: 1, start: 0 }, { end: 1450, frontType: 2, start: 1e3 }, { end: 2500, frontType: 1, start: 1975 }], surface: 1, turn: 2 }, "10608": { corners: [{ length: 275, start: 292 }, { length: 275, start: 567 }, { length: 250, start: 1325 }, { length: 325, start: 1575 }, { length: 275, start: 2350 }, { length: 250, start: 2625 }], course: 1, courseSetStatus: [], distance: 3400, distanceType: 4, finishTimeMax: 214e4, finishTimeMin: 2099e3, laneMax: 15e3, raceTrackId: 10006, slopes: [{ length: 75, slope: 2e4, start: 67 }, { length: 250, slope: -15e3, start: 192 }, { length: 150, slope: 15e3, start: 892 }, { length: 75, slope: 2e4, start: 2125 }, { length: 250, slope: -15e3, start: 2250 }, { length: 150, slope: 15e3, start: 2950 }], straights: [{ end: 292, frontType: 2, start: 0 }, { end: 1325, frontType: 1, start: 842 }, { end: 2350, frontType: 2, start: 1900 }, { end: 3400, frontType: 1, start: 2875 }], surface: 1, turn: 2 }, "10609": { corners: [{ length: 225, start: 350 }, { length: 224, start: 575 }], course: 1, courseSetStatus: [1], distance: 1300, distanceType: 1, finishTimeMax: 82e4, finishTimeMin: 766e3, laneMax: 12500, raceTrackId: 10006, slopes: [{ length: 200, slope: -1e4, start: 275 }, { length: 250, slope: 15e3, start: 800 }], straights: [{ end: 350, frontType: 2, start: 0 }, { end: 1300, frontType: 1, start: 799 }], surface: 2, turn: 2 }, "10610": { corners: [{ length: 225, start: 450 }, { length: 224, start: 675 }], course: 1, courseSetStatus: [2], distance: 1400, distanceType: 1, finishTimeMax: 94e4, finishTimeMin: 808e3, laneMax: 12500, raceTrackId: 10006, slopes: [{ length: 200, slope: -1e4, start: 375 }, { length: 250, slope: 15e3, start: 900 }], straights: [{ end: 450, frontType: 2, start: 0 }, { end: 1400, frontType: 1, start: 899 }], surface: 2, turn: 2 }, "10611": { corners: [{ length: 225, start: 650 }, { length: 224, start: 875 }], course: 1, courseSetStatus: [1, 2], distance: 1600, distanceType: 2, finishTimeMax: 108e4, finishTimeMin: 941e3, laneMax: 12500, raceTrackId: 10006, slopes: [{ length: 200, slope: -1e4, start: 575 }, { length: 250, slope: 15e3, start: 1100 }], straights: [{ end: 650, frontType: 2, start: 0 }, { end: 1600, frontType: 1, start: 1099 }], surface: 2, turn: 2 }, "10612": { corners: [{ length: 250, start: 200 }, { length: 250, start: 450 }, { length: 225, start: 1150 }, { length: 224, start: 1375 }], course: 1, courseSetStatus: [], distance: 2100, distanceType: 3, finishTimeMax: 133e4, finishTimeMin: 1274e3, laneMax: 12500, raceTrackId: 10006, slopes: [{ length: 200, slope: -1e4, start: 1075 }, { length: 250, slope: 15e3, start: 1600 }], straights: [{ end: 200, frontType: 1, start: 0 }, { end: 1150, frontType: 2, start: 700 }, { end: 2100, frontType: 1, start: 1599 }], surface: 2, turn: 2 }, "10613": { corners: [{ length: 250, start: 500 }, { length: 250, start: 750 }, { length: 225, start: 1450 }, { length: 225, start: 1675 }, { length: 500, start: 2348 }], course: 1, courseSetStatus: [2], distance: 2400, distanceType: 3, finishTimeMax: 156e4, finishTimeMin: 1491e3, laneMax: 12500, raceTrackId: 10006, slopes: [], straights: [{ end: 500, frontType: 1, start: 0 }, { end: 1450, frontType: 2, start: 1e3 }, { end: 2400, frontType: 1, start: 1900 }], surface: 2, turn: 2 }, "10701": { corners: [{ length: 250, start: 300 }, { length: 238, start: 550 }], course: 1, courseSetStatus: [], distance: 1200, distanceType: 1, finishTimeMax: 71e4, finishTimeMin: 675e3, laneMax: 14400, raceTrackId: 10007, slopes: [{ length: 775, slope: -1e4, start: 100 }, { length: 100, slope: 2e4, start: 875 }], straights: [{ end: 300, frontType: 2, start: 0 }, { end: 1200, frontType: 1, start: 788 }], surface: 1, turn: 2 }, "10702": { corners: [{ length: 250, start: 500 }, { length: 238, start: 750 }], course: 1, courseSetStatus: [], distance: 1400, distanceType: 1, finishTimeMax: 84e4, finishTimeMin: 8e5, laneMax: 14400, raceTrackId: 10007, slopes: [{ length: 775, slope: -1e4, start: 300 }, { length: 100, slope: 2e4, start: 1075 }], straights: [{ end: 500, frontType: 2, start: 0 }, { end: 1400, frontType: 1, start: 988 }], surface: 1, turn: 2 }, "10703": { corners: [{ length: 150, start: 150 }, { length: 250, start: 700 }, { length: 238, start: 950 }], course: 1, courseSetStatus: [1], distance: 1600, distanceType: 2, finishTimeMax: 95e4, finishTimeMin: 908e3, laneMax: 14400, raceTrackId: 10007, slopes: [{ length: 775, slope: -1e4, start: 500 }, { length: 100, slope: 2e4, start: 1275 }], straights: [{ end: 700, frontType: 2, start: 300 }, { end: 1600, frontType: 1, start: 1188 }], surface: 1, turn: 2 }, "10704": { corners: [{ length: 200, start: 300 }, { length: 200, start: 500 }, { length: 250, start: 1100 }, { length: 238, start: 1350 }], course: 1, courseSetStatus: [], distance: 2e3, distanceType: 3, finishTimeMax: 123e4, finishTimeMin: 1171e3, laneMax: 14400, raceTrackId: 10007, slopes: [{ length: 50, slope: 2e4, start: 0 }, { length: 775, slope: -1e4, start: 900 }, { length: 100, slope: 2e4, start: 1675 }], straights: [{ end: 300, frontType: 1, start: 0 }, { end: 1100, frontType: 2, start: 700 }, { end: 2e3, frontType: 1, start: 1588 }], surface: 1, turn: 2 }, "10705": { corners: [{ length: 200, start: 500 }, { length: 200, start: 700 }, { length: 250, start: 1300 }, { length: 238, start: 1550 }], course: 1, courseSetStatus: [2], distance: 2200, distanceType: 3, finishTimeMax: 135e4, finishTimeMin: 1302e3, laneMax: 14400, raceTrackId: 10007, slopes: [{ length: 150, slope: -1e4, start: 0 }, { length: 100, slope: 2e4, start: 150 }, { length: 775, slope: -1e4, start: 1100 }, { length: 100, slope: 2e4, start: 1875 }], straights: [{ end: 500, frontType: 1, start: 0 }, { end: 1300, frontType: 2, start: 900 }, { end: 2200, frontType: 1, start: 1788 }], surface: 1, turn: 2 }, "10706": { corners: [{ length: 200, start: 400 }, { length: 190, start: 600 }], course: 1, courseSetStatus: [], distance: 1200, distanceType: 1, finishTimeMax: 77e4, finishTimeMin: 69e4, laneMax: 13e3, raceTrackId: 10007, slopes: [], straights: [{ end: 400, frontType: 2, start: 0 }, { end: 1200, frontType: 1, start: 790 }], surface: 2, turn: 2 }, "10707": { corners: [{ length: 200, start: 600 }, { length: 190, start: 800 }], course: 1, courseSetStatus: [], distance: 1400, distanceType: 1, finishTimeMax: 94e4, finishTimeMin: 808e3, laneMax: 13e3, raceTrackId: 10007, slopes: [{ length: 600, slope: -15e3, start: 425 }, { length: 150, slope: 15e3, start: 1025 }], straights: [{ end: 600, frontType: 2, start: 0 }, { end: 1400, frontType: 1, start: 990 }], surface: 2, turn: 2 }, "10708": { corners: [{ length: 165, start: 270 }, { length: 165, start: 435 }, { length: 200, start: 1e3 }, { length: 190, start: 1200 }], course: 1, courseSetStatus: [2], distance: 1800, distanceType: 2, finishTimeMax: 118e4, finishTimeMin: 1081e3, laneMax: 13e3, raceTrackId: 10007, slopes: [{ length: 50, slope: 15e3, start: 0 }, { length: 600, slope: -15e3, start: 825 }, { length: 150, slope: 15e3, start: 1425 }], straights: [{ end: 270, frontType: 1, start: 0 }, { end: 1e3, frontType: 2, start: 600 }, { end: 1800, frontType: 1, start: 1390 }], surface: 2, turn: 2 }, "10709": { corners: [{ length: 165, start: 370 }, { length: 165, start: 535 }, { length: 200, start: 1100 }, { length: 190, start: 1300 }], course: 1, courseSetStatus: [], distance: 1900, distanceType: 3, finishTimeMax: 123e4, finishTimeMin: 1142e3, laneMax: 13e3, raceTrackId: 10007, slopes: [], straights: [{ end: 370, frontType: 1, start: 0 }, { end: 1100, frontType: 2, start: 700 }, { end: 1900, frontType: 1, start: 1490 }], surface: 2, turn: 2 }, "10801": { corners: [{ length: 275, start: 320 }, { length: 277, start: 595 }], course: 2, courseSetStatus: [], distance: 1200, distanceType: 1, finishTimeMax: 71e4, finishTimeMin: 675e3, laneMax: 14100, raceTrackId: 10008, slopes: [{ length: 175, slope: 15e3, start: 120 }, { length: 150, slope: -15e3, start: 420 }], straights: [{ end: 320, frontType: 2, start: 0 }, { end: 1200, frontType: 1, start: 872 }], surface: 1, turn: 1 }, "10802": { corners: [{ length: 275, start: 520 }, { length: 277, start: 795 }], course: 2, courseSetStatus: [], distance: 1400, distanceType: 1, finishTimeMax: 84e4, finishTimeMin: 8e5, laneMax: 14100, raceTrackId: 10008, slopes: [{ length: 175, slope: 15e3, start: 320 }, { length: 150, slope: -15e3, start: 620 }], straights: [{ end: 520, frontType: 2, start: 0 }, { end: 1400, frontType: 1, start: 1072 }], surface: 1, turn: 1 }, "10803": { corners: [{ length: 250, start: 500 }, { length: 247, start: 750 }], course: 3, courseSetStatus: [], distance: 1400, distanceType: 1, finishTimeMax: 84e4, finishTimeMin: 8e5, laneMax: 14100, raceTrackId: 10008, slopes: [{ length: 100, slope: 2e4, start: 250 }, { length: 225, slope: 1e4, start: 350 }, { length: 150, slope: -2e4, start: 575 }], straights: [{ end: 500, frontType: 2, start: 0 }, { end: 1400, frontType: 1, start: 997 }], surface: 1, turn: 1 }, "10804": { corners: [{ length: 275, start: 720 }, { length: 277, start: 995 }], course: 2, courseSetStatus: [1], distance: 1600, distanceType: 2, finishTimeMax: 95e4, finishTimeMin: 908e3, laneMax: 14100, raceTrackId: 10008, slopes: [{ length: 175, slope: 15e3, start: 520 }, { length: 150, slope: -15e3, start: 820 }], straights: [{ end: 720, frontType: 2, start: 200 }, { end: 1600, frontType: 1, start: 1272 }], surface: 1, turn: 1 }, "10805": { corners: [{ length: 250, start: 700 }, { length: 247, start: 950 }], course: 3, courseSetStatus: [1], distance: 1600, distanceType: 2, finishTimeMax: 95e4, finishTimeMin: 908e3, laneMax: 14100, raceTrackId: 10008, slopes: [{ length: 100, slope: 2e4, start: 450 }, { length: 225, slope: 1e4, start: 550 }, { length: 150, slope: -2e4, start: 775 }], straights: [{ end: 700, frontType: 2, start: 200 }, { end: 1600, frontType: 1, start: 1197 }], surface: 1, turn: 1 }, "10806": { corners: [{ length: 250, start: 900 }, { length: 247, start: 1150 }], course: 3, courseSetStatus: [], distance: 1800, distanceType: 2, finishTimeMax: 11e5, finishTimeMin: 1044e3, laneMax: 14100, raceTrackId: 10008, slopes: [{ length: 100, slope: 2e4, start: 650 }, { length: 225, slope: 1e4, start: 750 }, { length: 150, slope: -2e4, start: 975 }], straights: [{ end: 900, frontType: 2, start: 400 }, { end: 1800, frontType: 1, start: 1397 }], surface: 1, turn: 1 }, "10807": { corners: [{ length: 185, start: 400 }, { length: 185, start: 585 }, { length: 275, start: 1120 }, { length: 277, start: 1395 }], course: 2, courseSetStatus: [3], distance: 2e3, distanceType: 3, finishTimeMax: 123e4, finishTimeMin: 1171e3, laneMax: 14100, raceTrackId: 10008, slopes: [{ length: 175, slope: 15e3, start: 970 }, { length: 150, slope: -15e3, start: 1270 }], straights: [{ end: 400, frontType: 1, start: 0 }, { end: 1120, frontType: 2, start: 770 }, { end: 2e3, frontType: 1, start: 1672 }], surface: 1, turn: 1 }, "10808": { corners: [{ length: 200, start: 400 }, { length: 200, start: 600 }, { length: 250, start: 1300 }, { length: 247, start: 1550 }], course: 3, courseSetStatus: [1], distance: 2200, distanceType: 3, finishTimeMax: 135e4, finishTimeMin: 1302e3, laneMax: 14100, raceTrackId: 10008, slopes: [{ length: 100, slope: 2e4, start: 1050 }, { length: 225, slope: 1e4, start: 1150 }, { length: 150, slope: -2e4, start: 1375 }], straights: [{ end: 400, frontType: 1, start: 0 }, { end: 1300, frontType: 2, start: 800 }, { end: 2200, frontType: 1, start: 1797 }], surface: 1, turn: 1 }, "10809": { corners: [{ length: 200, start: 600 }, { length: 200, start: 800 }, { length: 250, start: 1500 }, { length: 247, start: 1750 }], course: 3, courseSetStatus: [3], distance: 2400, distanceType: 3, finishTimeMax: 149e4, finishTimeMin: 1416e3, laneMax: 14100, raceTrackId: 10008, slopes: [{ length: 100, slope: 2e4, start: 1250 }, { length: 225, slope: 1e4, start: 1350 }, { length: 150, slope: -2e4, start: 1575 }], straights: [{ end: 600, frontType: 1, start: 0 }, { end: 1500, frontType: 2, start: 1e3 }, { end: 2400, frontType: 1, start: 1997 }], surface: 1, turn: 1 }, "10810": { corners: [{ length: 250, start: 261 }, { length: 250, start: 511 }, { length: 200, start: 1250 }, { length: 200, start: 1450 }, { length: 250, start: 2100 }, { length: 247, start: 2350 }], course: 3, courseSetStatus: [3, 5], distance: 3e3, distanceType: 4, finishTimeMax: 19e5, finishTimeMin: 1815e3, laneMax: 14100, raceTrackId: 10008, slopes: [{ length: 100, slope: 2e4, start: 11 }, { length: 225, slope: 1e4, start: 111 }, { length: 150, slope: -2e4, start: 336 }, { length: 100, slope: 2e4, start: 1850 }, { length: 225, slope: 1e4, start: 1950 }, { length: 150, slope: -2e4, start: 2175 }], straights: [{ end: 261, frontType: 2, start: 0 }, { end: 1250, frontType: 1, start: 761 }, { end: 2100, frontType: 2, start: 1650 }, { end: 3e3, frontType: 1, start: 2597 }], surface: 1, turn: 1 }, "10811": { corners: [{ length: 250, start: 458 }, { length: 250, start: 708 }, { length: 200, start: 1450 }, { length: 200, start: 1650 }, { length: 250, start: 2300 }, { length: 247, start: 2550 }], course: 3, courseSetStatus: [], distance: 3200, distanceType: 4, finishTimeMax: 204e4, finishTimeMin: 193e4, laneMax: 14100, raceTrackId: 10008, slopes: [{ length: 100, slope: 2e4, start: 208 }, { length: 225, slope: 1e4, start: 308 }, { length: 150, slope: -2e4, start: 533 }, { length: 100, slope: 2e4, start: 2050 }, { length: 225, slope: 1e4, start: 2150 }, { length: 150, slope: -2e4, start: 2375 }], straights: [{ end: 458, frontType: 2, start: 0 }, { end: 1450, frontType: 1, start: 958 }, { end: 2300, frontType: 2, start: 1850 }, { end: 3200, frontType: 1, start: 2797 }], surface: 1, turn: 1 }, "10812": { corners: [{ length: 225, start: 400 }, { length: 246, start: 625 }], course: 1, courseSetStatus: [], distance: 1200, distanceType: 1, finishTimeMax: 77e4, finishTimeMin: 69e4, laneMax: 13e3, raceTrackId: 10008, slopes: [{ length: 200, slope: 15e3, start: 175 }, { length: 200, slope: -15e3, start: 475 }], straights: [{ end: 400, frontType: 2, start: 0 }, { end: 1200, frontType: 1, start: 871 }], surface: 2, turn: 1 }, "10813": { corners: [{ length: 225, start: 600 }, { length: 246, start: 825 }], course: 1, courseSetStatus: [], distance: 1400, distanceType: 1, finishTimeMax: 94e4, finishTimeMin: 808e3, laneMax: 13e3, raceTrackId: 10008, slopes: [{ length: 200, slope: 15e3, start: 375 }, { length: 200, slope: -15e3, start: 675 }], straights: [{ end: 600, frontType: 2, start: 100 }, { end: 1400, frontType: 1, start: 1071 }], surface: 2, turn: 1 }, "10814": { corners: [{ length: 150, start: 300 }, { length: 150, start: 450 }, { length: 225, start: 1e3 }, { length: 246, start: 1225 }], course: 1, courseSetStatus: [], distance: 1800, distanceType: 2, finishTimeMax: 118e4, finishTimeMin: 1081e3, laneMax: 13e3, raceTrackId: 10008, slopes: [{ length: 200, slope: 15e3, start: 775 }, { length: 200, slope: -15e3, start: 1075 }], straights: [{ end: 300, frontType: 1, start: 0 }, { end: 1e3, frontType: 2, start: 600 }, { end: 1800, frontType: 1, start: 1471 }], surface: 2, turn: 1 }, "10815": { corners: [{ length: 150, start: 400 }, { length: 150, start: 550 }, { length: 225, start: 1100 }, { length: 246, start: 1325 }], course: 1, courseSetStatus: [], distance: 1900, distanceType: 3, finishTimeMax: 123e4, finishTimeMin: 1142e3, laneMax: 13e3, raceTrackId: 10008, slopes: [{ length: 200, slope: 15e3, start: 875 }, { length: 200, slope: -15e3, start: 1175 }], straights: [{ end: 400, frontType: 1, start: 0 }, { end: 1100, frontType: 2, start: 700 }, { end: 1900, frontType: 1, start: 1571 }], surface: 2, turn: 1 }, "10901": { corners: [{ length: 300, start: 250 }, { length: 294, start: 550 }], course: 2, courseSetStatus: [], distance: 1200, distanceType: 1, finishTimeMax: 71e4, finishTimeMin: 675e3, laneMax: 12500, raceTrackId: 10009, slopes: [{ length: 595, slope: -1e4, start: 400 }, { length: 125, slope: 2e4, start: 1e3 }], straights: [{ end: 250, frontType: 2, start: 0 }, { end: 1200, frontType: 1, start: 844 }], surface: 1, turn: 1 }, "10902": { corners: [{ length: 300, start: 450 }, { length: 294, start: 750 }], course: 2, courseSetStatus: [], distance: 1400, distanceType: 1, finishTimeMax: 84e4, finishTimeMin: 8e5, laneMax: 12500, raceTrackId: 10009, slopes: [{ length: 595, slope: -1e4, start: 600 }, { length: 125, slope: 2e4, start: 1200 }], straights: [{ end: 450, frontType: 2, start: 0 }, { end: 1400, frontType: 1, start: 1044 }], surface: 1, turn: 1 }, "10903": { corners: [{ length: 350, start: 450 }, { length: 327, start: 800 }], course: 3, courseSetStatus: [3], distance: 1600, distanceType: 2, finishTimeMax: 95e4, finishTimeMin: 908e3, laneMax: 12500, raceTrackId: 10009, slopes: [{ length: 400, slope: -1e4, start: 950 }, { length: 120, slope: 2e4, start: 1405 }], straights: [{ end: 450, frontType: 2, start: 0 }, { end: 1600, frontType: 1, start: 1127 }], surface: 1, turn: 1 }, "10904": { corners: [{ length: 350, start: 650 }, { length: 327, start: 1e3 }], course: 3, courseSetStatus: [3], distance: 1800, distanceType: 2, finishTimeMax: 11e5, finishTimeMin: 1044e3, laneMax: 12500, raceTrackId: 10009, slopes: [{ length: 400, slope: -1e4, start: 1150 }, { length: 120, slope: 2e4, start: 1605 }], straights: [{ end: 650, frontType: 2, start: 0 }, { end: 1800, frontType: 1, start: 1327 }], surface: 1, turn: 1 }, "10905": { corners: [{ length: 190, start: 320 }, { length: 190, start: 510 }, { length: 300, start: 1050 }, { length: 294, start: 1350 }], course: 2, courseSetStatus: [4], distance: 2e3, distanceType: 3, finishTimeMax: 123e4, finishTimeMin: 1171e3, laneMax: 12500, raceTrackId: 10009, slopes: [{ length: 90, slope: -1e4, start: 0 }, { length: 125, slope: 2e4, start: 95 }, { length: 595, slope: -1e4, start: 1200 }, { length: 125, slope: 2e4, start: 1800 }], straights: [{ end: 320, frontType: 1, start: 0 }, { end: 1050, frontType: 2, start: 700 }, { end: 2e3, frontType: 1, start: 1644 }], surface: 1, turn: 1 }, "10906": { corners: [{ length: 190, start: 520 }, { length: 190, start: 710 }, { length: 300, start: 1250 }, { length: 294, start: 1550 }], course: 2, courseSetStatus: [1], distance: 2200, distanceType: 3, finishTimeMax: 135e4, finishTimeMin: 1302e3, laneMax: 12500, raceTrackId: 10009, slopes: [{ length: 290, slope: -1e4, start: 0 }, { length: 125, slope: 2e4, start: 295 }, { length: 595, slope: -1e4, start: 1400 }, { length: 125, slope: 2e4, start: 2e3 }], straights: [{ end: 520, frontType: 1, start: 0 }, { end: 1250, frontType: 2, start: 900 }, { end: 2200, frontType: 1, start: 1844 }], surface: 1, turn: 1 }, "10907": { corners: [{ length: 190, start: 370 }, { length: 190, start: 560 }, { length: 350, start: 1250 }, { length: 327, start: 1600 }], course: 3, courseSetStatus: [3], distance: 2400, distanceType: 3, finishTimeMax: 149e4, finishTimeMin: 1416e3, laneMax: 12500, raceTrackId: 10009, slopes: [{ length: 115, slope: -1e4, start: 0 }, { length: 120, slope: 2e4, start: 170 }, { length: 400, slope: -1e4, start: 1750 }, { length: 120, slope: 2e4, start: 2205 }], straights: [{ end: 370, frontType: 1, start: 0 }, { end: 1250, frontType: 2, start: 750 }, { end: 2400, frontType: 1, start: 1927 }], surface: 1, turn: 1 }, "10908": { corners: [{ length: 190, start: 570 }, { length: 190, start: 760 }, { length: 350, start: 1450 }, { length: 327, start: 1800 }], course: 3, courseSetStatus: [], distance: 2600, distanceType: 4, finishTimeMax: 165e4, finishTimeMin: 1576e3, laneMax: 12500, raceTrackId: 10009, slopes: [{ length: 315, slope: -1e4, start: 0 }, { length: 120, slope: 2e4, start: 370 }, { length: 400, slope: -1e4, start: 1950 }, { length: 120, slope: 2e4, start: 2405 }], straights: [{ end: 570, frontType: 1, start: 0 }, { end: 1450, frontType: 2, start: 950 }, { end: 2600, frontType: 1, start: 2127 }], surface: 1, turn: 1 }, "10909": { corners: [{ length: 300, start: 345 }, { length: 294, start: 645 }, { length: 190, start: 1320 }, { length: 190, start: 1510 }, { length: 300, start: 2050 }, { length: 294, start: 2350 }], course: 2, courseSetStatus: [3], distance: 3e3, distanceType: 4, finishTimeMax: 19e5, finishTimeMin: 1815e3, laneMax: 12500, raceTrackId: 10009, slopes: [{ length: 595, slope: -1e4, start: 495 }, { length: 125, slope: 2e4, start: 1095 }, { length: 595, slope: -1e4, start: 2200 }, { length: 125, slope: 2e4, start: 2800 }], straights: [{ end: 345, frontType: 2, start: 0 }, { end: 1320, frontType: 1, start: 939 }, { end: 2050, frontType: 2, start: 1700 }, { end: 3e3, frontType: 1, start: 2644 }], surface: 1, turn: 1 }, "10910": { corners: [{ length: 250, start: 350 }, { length: 248, start: 600 }], course: 1, courseSetStatus: [], distance: 1200, distanceType: 1, finishTimeMax: 77e4, finishTimeMin: 69e4, laneMax: 12e3, raceTrackId: 10009, slopes: [{ length: 800, slope: -1e4, start: 200 }, { length: 125, slope: 15e3, start: 1e3 }], straights: [{ end: 350, frontType: 2, start: 0 }, { end: 1200, frontType: 1, start: 848 }], surface: 2, turn: 1 }, "10911": { corners: [{ length: 250, start: 550 }, { length: 248, start: 800 }], course: 1, courseSetStatus: [], distance: 1400, distanceType: 1, finishTimeMax: 94e4, finishTimeMin: 808e3, laneMax: 12e3, raceTrackId: 10009, slopes: [{ length: 800, slope: -1e4, start: 400 }, { length: 125, slope: 15e3, start: 1200 }], straights: [{ end: 550, frontType: 2, start: 0 }, { end: 1400, frontType: 1, start: 1048 }], surface: 2, turn: 1 }, "10912": { corners: [{ length: 150, start: 300 }, { length: 150, start: 450 }, { length: 250, start: 950 }, { length: 248, start: 1200 }], course: 1, courseSetStatus: [], distance: 1800, distanceType: 2, finishTimeMax: 118e4, finishTimeMin: 1081e3, laneMax: 12e3, raceTrackId: 10009, slopes: [{ length: 125, slope: 15e3, start: 75 }, { length: 800, slope: -1e4, start: 800 }, { length: 125, slope: 15e3, start: 1600 }], straights: [{ end: 300, frontType: 1, start: 0 }, { end: 950, frontType: 2, start: 600 }, { end: 1800, frontType: 1, start: 1448 }], surface: 2, turn: 1 }, "10913": { corners: [{ length: 150, start: 500 }, { length: 150, start: 650 }, { length: 250, start: 1150 }, { length: 248, start: 1400 }], course: 1, courseSetStatus: [2, 3], distance: 2e3, distanceType: 3, finishTimeMax: 129e4, finishTimeMin: 1219e3, laneMax: 12e3, raceTrackId: 10009, slopes: [{ length: 275, slope: -1e4, start: 0 }, { length: 125, slope: 15e3, start: 275 }, { length: 800, slope: -1e4, start: 1e3 }, { length: 125, slope: 15e3, start: 1800 }], straights: [{ end: 500, frontType: 1, start: 0 }, { end: 1150, frontType: 2, start: 800 }, { end: 2e3, frontType: 1, start: 1648 }], surface: 2, turn: 1 }, "10914": { corners: [{ length: 350, start: 370 }, { length: 350, start: 720 }, { length: 190, start: 1520 }, { length: 190, start: 1710 }, { length: 300, start: 2250 }, { length: 294, start: 2550 }], course: 4, courseSetStatus: [], distance: 3200, distanceType: 4, finishTimeMax: 204e4, finishTimeMin: 193e4, laneMax: 12500, raceTrackId: 10009, slopes: [{ length: 400, slope: -1e4, start: 870 }, { length: 120, slope: 2e4, start: 1325 }, { length: 595, slope: -1e4, start: 2400 }, { length: 125, slope: 2e4, start: 3e3 }], straights: [{ end: 370, frontType: 2, start: 0 }, { end: 1520, frontType: 1, start: 1070 }, { end: 2250, frontType: 2, start: 1900 }, { end: 3200, frontType: 1, start: 2844 }], surface: 1, turn: 1 }, "11001": { corners: [{ length: 205, start: 500 }, { length: 202, start: 705 }], course: 1, courseSetStatus: [1], distance: 1200, distanceType: 1, finishTimeMax: 71e4, finishTimeMin: 675e3, laneMax: 14500, raceTrackId: 10010, slopes: [{ length: 60, slope: -15e3, start: 0 }], straights: [{ end: 500, frontType: 2, start: 0 }, { end: 1200, frontType: 1, start: 907 }], surface: 1, turn: 1 }, "11002": { corners: [{ length: 205, start: 290 }, { length: 205, start: 495 }, { length: 205, start: 1100 }, { length: 202, start: 1305 }], course: 1, courseSetStatus: [], distance: 1800, distanceType: 2, finishTimeMax: 11e5, finishTimeMin: 1044e3, laneMax: 14500, raceTrackId: 10010, slopes: [{ length: 255, slope: 15e3, start: 280 }], straights: [{ end: 290, frontType: 1, start: 0 }, { end: 1100, frontType: 2, start: 700 }, { end: 1800, frontType: 1, start: 1507 }], surface: 1, turn: 1 }, "11003": { corners: [{ length: 205, start: 490 }, { length: 205, start: 695 }, { length: 205, start: 1300 }, { length: 202, start: 1505 }], course: 1, courseSetStatus: [3], distance: 2e3, distanceType: 3, finishTimeMax: 123e4, finishTimeMin: 1171e3, laneMax: 14500, raceTrackId: 10010, slopes: [{ length: 255, slope: 15e3, start: 480 }], straights: [{ end: 490, frontType: 1, start: 0 }, { end: 1300, frontType: 2, start: 900 }, { end: 2e3, frontType: 1, start: 1707 }], surface: 1, turn: 1 }, "11004": { corners: [{ length: 205, start: 309 }, { length: 205, start: 514 }, { length: 205, start: 1110 }, { length: 205, start: 1315 }, { length: 205, start: 1900 }, { length: 202, start: 2105 }], course: 1, courseSetStatus: [2], distance: 2600, distanceType: 4, finishTimeMax: 165e4, finishTimeMin: 1576e3, laneMax: 14500, raceTrackId: 10010, slopes: [{ length: 255, slope: 15e3, start: 1100 }], straights: [{ end: 309, frontType: 2, start: 0 }, { end: 1110, frontType: 1, start: 719 }, { end: 1900, frontType: 2, start: 1520 }, { end: 2600, frontType: 1, start: 2307 }], surface: 1, turn: 1 }, "11005": { corners: [{ length: 180, start: 360 }, { length: 169, start: 540 }], course: 1, courseSetStatus: [1], distance: 1e3, distanceType: 1, finishTimeMax: 63e4, finishTimeMin: 574e3, laneMax: 12e3, raceTrackId: 10010, slopes: [], straights: [{ end: 360, frontType: 2, start: 0 }, { end: 1e3, frontType: 1, start: 709 }], surface: 2, turn: 1 }, "11006": { corners: [{ length: 180, start: 340 }, { length: 180, start: 520 }, { length: 180, start: 1060 }, { length: 169, start: 1240 }], course: 1, courseSetStatus: [], distance: 1700, distanceType: 2, finishTimeMax: 113e4, finishTimeMin: 1014e3, laneMax: 12e3, raceTrackId: 10010, slopes: [{ length: 150, slope: 15e3, start: 370 }], straights: [{ end: 340, frontType: 1, start: 0 }, { end: 1060, frontType: 2, start: 700 }, { end: 1700, frontType: 1, start: 1409 }], surface: 2, turn: 1 }, "11007": { corners: [{ length: 180, start: 312 }, { length: 180, start: 492 }, { length: 180, start: 1040 }, { length: 180, start: 1220 }, { length: 180, start: 1760 }, { length: 169, start: 1940 }], course: 1, courseSetStatus: [], distance: 2400, distanceType: 3, finishTimeMax: 156e4, finishTimeMin: 1491e3, laneMax: 12e3, raceTrackId: 10010, slopes: [], straights: [{ end: 312, frontType: 2, start: 0 }, { end: 1040, frontType: 1, start: 672 }, { end: 1760, frontType: 2, start: 1400 }, { end: 2400, frontType: 1, start: 2109 }], surface: 2, turn: 1 }, "11101": { corners: [{ length: 150, start: 500 }, { length: 164, start: 650 }], course: 1, courseSetStatus: [4, 5], distance: 1200, distanceType: 1, finishTimeMax: 77e4, finishTimeMin: 69e4, laneMax: 12e3, raceTrackId: 10101, slopes: [], straights: [{ end: 500, frontType: 2, start: 0 }, { end: 1200, frontType: 1, start: 814 }], surface: 2, turn: 1 }, "11102": { corners: [{ length: 150, start: 300 }, { length: 150, start: 500 }, { length: 150, start: 1100 }, { length: 164, start: 1250 }], course: 1, courseSetStatus: [3], distance: 1800, distanceType: 2, finishTimeMax: 118e4, finishTimeMin: 1081e3, laneMax: 12e3, raceTrackId: 10101, slopes: [], straights: [{ end: 301, frontType: 1, start: 0 }, { end: 1100.23, frontType: 2, start: 600 }, { end: 1800, frontType: 1, start: 1414 }], surface: 2, turn: 1 }, "11103": { corners: [{ length: 150, start: 500 }, { length: 150, start: 650 }, { length: 150, start: 1300 }, { length: 164, start: 1450 }], course: 1, courseSetStatus: [2], distance: 2e3, distanceType: 3, finishTimeMax: 129e4, finishTimeMin: 1219e3, laneMax: 12e3, raceTrackId: 10101, slopes: [], straights: [{ end: 500, frontType: 1, start: 0 }, { end: 1300, frontType: 2, start: 800 }, { end: 2e3, frontType: 1, start: 1614 }], surface: 2, turn: 1 }, "11203": { corners: [{ length: 417, start: 1e3 }, { length: 200, start: 1417 }], course: 1, courseSetStatus: [2, 3], distance: 2400, distanceType: 3, finishTimeMax: 165e4, finishTimeMin: 145e4, laneMax: 12e3, raceTrackId: 10201, slopes: [{ length: 600, slope: 2e4, start: 400 }, { length: 383, slope: -2e4, start: 1017 }, { length: 217, slope: -15e3, start: 1400 }], straights: [{ end: 1e3, frontType: 2, start: 0 }, { end: 1866, frontType: 3, start: 1617 }, { end: 2400, frontType: 1, start: 1867 }], surface: 1, turn: 1 }, "11301": { corners: [{ length: 100, start: 300 }, { length: 100, start: 400 }, { length: 100, start: 900 }, { length: 100, start: 1e3 }], course: 1, courseSetStatus: [5], distance: 1400, distanceType: 1, finishTimeMax: 94e4, finishTimeMin: 87e4, laneMax: 13500, raceTrackId: 10103, slopes: [], straights: [{ end: 300, frontType: 1, start: 0 }, { end: 900, frontType: 2, start: 500 }, { end: 1400, frontType: 1, start: 1100 }], surface: 2, turn: 2 }, "11302": { corners: [{ length: 100, start: 500 }, { length: 100, start: 600 }, { length: 100, start: 1100 }, { length: 100, start: 1200 }], course: 1, courseSetStatus: [5], distance: 1600, distanceType: 2, finishTimeMax: 108e4, finishTimeMin: 98e4, laneMax: 13500, raceTrackId: 10103, slopes: [], straights: [{ end: 500, frontType: 1, start: 100 }, { end: 1100, frontType: 2, start: 700 }, { end: 1600, frontType: 1, start: 1300 }], surface: 2, turn: 2 }, "11303": { corners: [{ length: 100, start: 400 }, { length: 100, start: 500 }, { length: 100, start: 1e3 }, { length: 100, start: 1100 }, { length: 100, start: 1600 }, { length: 100, start: 1700 }], course: 1, courseSetStatus: [2, 5], distance: 2100, distanceType: 3, finishTimeMax: 14e5, finishTimeMin: 131e4, laneMax: 13500, raceTrackId: 10103, slopes: [], straights: [{ end: 400, frontType: 2, start: 0 }, { end: 1e3, frontType: 1, start: 600 }, { end: 1600, frontType: 2, start: 1200 }, { end: 2100, frontType: 1, start: 1800 }], surface: 2, turn: 2 }, "11401": { corners: [{ length: 170, start: 370 }, { length: 152, start: 540 }], course: 1, courseSetStatus: [1], distance: 1e3, distanceType: 1, finishTimeMax: 63e4, finishTimeMin: 58e4, laneMax: 13500, raceTrackId: 10104, slopes: [], straights: [{ end: 370, frontType: 2, start: 0 }, { end: 1e3, frontType: 1, start: 692 }], surface: 2, turn: 2 }, "11402": { corners: [{ length: 180, start: 260 }, { length: 160, start: 440 }, { length: 170, start: 970 }, { length: 152, start: 1140 }], course: 1, courseSetStatus: [], distance: 1600, distanceType: 2, finishTimeMax: 108e4, finishTimeMin: 96e4, laneMax: 13500, raceTrackId: 10104, slopes: [], straights: [{ end: 260, frontType: 1, start: 0 }, { end: 970, frontType: 2, start: 600 }, { end: 1600, frontType: 1, start: 1292 }], surface: 2, turn: 2 }, "11403": { corners: [{ length: 180, start: 460 }, { length: 160, start: 640 }, { length: 170, start: 1170 }, { length: 152, start: 1340 }], course: 1, courseSetStatus: [], distance: 1800, distanceType: 2, finishTimeMax: 118e4, finishTimeMin: 108e4, laneMax: 13500, raceTrackId: 10104, slopes: [], straights: [{ end: 460, frontType: 1, start: 90 }, { end: 1170, frontType: 2, start: 800 }, { end: 1800, frontType: 1, start: 1492 }], surface: 2, turn: 2 }, "11404": { corners: [{ length: 170, start: 370 }, { length: 150, start: 540 }, { length: 180, start: 1060 }, { length: 160, start: 1240 }, { length: 170, start: 1770 }, { length: 152, start: 1940 }], course: 1, courseSetStatus: [2], distance: 2400, distanceType: 3, finishTimeMax: 156e4, finishTimeMin: 15e5, laneMax: 13500, raceTrackId: 10104, slopes: [], straights: [{ end: 370, frontType: 2, start: 0 }, { end: 1060, frontType: 1, start: 690 }, { end: 1770, frontType: 2, start: 1400 }, { end: 2400, frontType: 1, start: 2092 }], surface: 2, turn: 2 }, "11501": { corners: [{ length: 200, start: 500 }, { length: 200, start: 700 }], course: 1, courseSetStatus: [2], distance: 1200, distanceType: 1, finishTimeMax: 77e4, finishTimeMin: 69e4, laneMax: 13500, raceTrackId: 10105, slopes: [{ length: 375, slope: 1e4, start: 100 }, { length: 450, slope: -15e3, start: 475 }, { length: 175, slope: 1e4, start: 975 }], straights: [{ end: 500, frontType: 2, start: 100 }, { end: 1200, frontType: 1, start: 900 }], surface: 2, turn: 2 }, "11502": { corners: [{ length: 200, start: 900 }, { length: 200, start: 1100 }], course: 1, courseSetStatus: [2, 5], distance: 1600, distanceType: 2, finishTimeMax: 108e4, finishTimeMin: 93e4, laneMax: 13500, raceTrackId: 10105, slopes: [{ length: 375, slope: 1e4, start: 500 }, { length: 450, slope: -15e3, start: 875 }, { length: 175, slope: 1e4, start: 1375 }], straights: [{ end: 900, frontType: 2, start: 500 }, { end: 1600, frontType: 1, start: 1300 }], surface: 2, turn: 2 }, "11503": { corners: [{ length: 200, start: 300 }, { length: 200, start: 500 }, { length: 200, start: 1100 }, { length: 200, start: 1300 }], course: 1, courseSetStatus: [2, 5], distance: 1800, distanceType: 2, finishTimeMax: 118e4, finishTimeMin: 11e5, laneMax: 13500, raceTrackId: 10105, slopes: [{ length: 150, slope: 1e4, start: 0 }, { length: 450, slope: -15e3, start: 700 }, { length: 175, slope: 1e4, start: 1575 }], straights: [{ end: 300, frontType: 1, start: 0 }, { end: 1100, frontType: 2, start: 700 }, { end: 1800, frontType: 1, start: 1500 }], surface: 2, turn: 2 }, "11504": { corners: [{ length: 200, start: 500 }, { length: 200, start: 700 }, { length: 200, start: 1300 }, { length: 200, start: 1500 }], course: 1, courseSetStatus: [2], distance: 2e3, distanceType: 3, finishTimeMax: 129e4, finishTimeMin: 121e4, laneMax: 13500, raceTrackId: 10105, slopes: [{ length: 175, slope: 1e4, start: 175 }, { length: 375, slope: 1e4, start: 900 }, { length: 450, slope: -15e3, start: 1275 }, { length: 175, slope: 1e4, start: 1775 }], straights: [{ end: 500, frontType: 1, start: 100 }, { end: 1300, frontType: 2, start: 900 }, { end: 2e3, frontType: 1, start: 1700 }], surface: 2, turn: 2 }, "11605": { corners: [{ length: 150, start: 700 }, { length: 150, start: 850 }, { length: 150, start: 1400 }, { length: 150, start: 1550 }], course: 1, courseSetStatus: [], distance: 2e3, distanceType: 3, finishTimeMax: 1232e3, finishTimeMin: 1172e3, laneMax: 12e3, raceTrackId: 10202, slopes: [{ length: 150, slope: -2e4, start: 0 }], straights: [{ end: 700, frontType: 1, start: 300 }, { end: 1400, frontType: 2, start: 1e3 }, { end: 2e3, frontType: 1, start: 1700 }], surface: 1, turn: 2 }, "11612": { corners: [{ length: 200, start: 500 }, { length: 200, start: 700 }, { length: 200, start: 1300 }, { length: 200, start: 1500 }], course: 1, courseSetStatus: [2], distance: 2e3, distanceType: 3, finishTimeMax: 129e4, finishTimeMin: 121e4, laneMax: 135e3, raceTrackId: 10202, slopes: [{ length: 175, slope: 1e4, start: 175 }, { length: 375, slope: 1e4, start: 900 }, { length: 450, slope: -15e3, start: 1275 }, { length: 175, slope: 1e4, start: 1775 }], straights: [{ end: 500, frontType: 1, start: 100 }, { end: 1300, frontType: 2, start: 900 }, { end: 2e3, frontType: 1, start: 1700 }], surface: 1, turn: 2 } };

  // vendor/CourseData.ts
  var Surface = /* @__PURE__ */ ((Surface2) => {
    Surface2[Surface2["Turf"] = 1] = "Turf";
    Surface2[Surface2["Dirt"] = 2] = "Dirt";
    return Surface2;
  })(Surface || {});
  var DistanceType = /* @__PURE__ */ ((DistanceType3) => {
    DistanceType3[DistanceType3["Short"] = 1] = "Short";
    DistanceType3[DistanceType3["Mile"] = 2] = "Mile";
    DistanceType3[DistanceType3["Mid"] = 3] = "Mid";
    DistanceType3[DistanceType3["Long"] = 4] = "Long";
    return DistanceType3;
  })(DistanceType || {});
  var Orientation = /* @__PURE__ */ ((Orientation2) => {
    Orientation2[Orientation2["Clockwise"] = 1] = "Clockwise";
    Orientation2[Orientation2["Counterclockwise"] = 2] = "Counterclockwise";
    Orientation2[Orientation2["UnusedOrientation"] = 3] = "UnusedOrientation";
    Orientation2[Orientation2["NoTurns"] = 4] = "NoTurns";
    return Orientation2;
  })(Orientation || {});
  var CourseHelpers;
  ((CourseHelpers2) => {
    function assertIsPhase(phase) {
      strict(phase == 0 || phase == 1 || phase == 2 || phase == 3);
    }
    CourseHelpers2.assertIsPhase = assertIsPhase;
    function assertIsSurface(surface) {
      strict(Surface.hasOwnProperty(surface));
    }
    CourseHelpers2.assertIsSurface = assertIsSurface;
    function assertIsDistanceType(distanceType) {
      strict(DistanceType.hasOwnProperty(distanceType));
    }
    CourseHelpers2.assertIsDistanceType = assertIsDistanceType;
    function assertIsOrientation(orientation) {
      strict(Orientation.hasOwnProperty(orientation));
    }
    CourseHelpers2.assertIsOrientation = assertIsOrientation;
    function isSortedByStart(arr) {
      const init = [true, -1];
      function isSorted(a, b) {
        return [a[0] && b.start > a[1], b.start];
      }
      return arr.reduce(isSorted, init)[0];
    }
    CourseHelpers2.isSortedByStart = isSortedByStart;
    function phaseStart(distance, phase) {
      switch (phase) {
        case 0:
          return 0;
        case 1:
          return distance * 1 / 6;
        case 2:
          return distance * 2 / 3;
        case 3:
          return distance * 5 / 6;
      }
    }
    CourseHelpers2.phaseStart = phaseStart;
    function phaseEnd(distance, phase) {
      switch (phase) {
        case 0:
          return distance * 1 / 6;
        case 1:
          return distance * 2 / 3;
        case 2:
          return distance * 5 / 6;
        case 3:
          return distance;
      }
    }
    CourseHelpers2.phaseEnd = phaseEnd;
    function courseSpeedModifier(course, stats) {
      const statvalues = [0, stats.speed, stats.stamina, stats.power, stats.guts, stats.wisdom].map((x) => Math.min(x, 901));
      return 1 + course.courseSetStatus.map(
        (stat) => (1 + Math.floor(statvalues[stat] / 300.01)) * 0.05
      ).reduce((a, b) => a + b, 0) / Math.max(course.courseSetStatus.length, 1);
    }
    CourseHelpers2.courseSpeedModifier = courseSpeedModifier;
    function getCourse(courseId) {
      const course = course_data_default[courseId];
      if (!isSortedByStart(course.slopes)) course.slopes.sort((a, b) => a.start - b.start);
      Object.keys(course).forEach((k) => Object.freeze(course[k]));
      return Object.freeze(course);
    }
    CourseHelpers2.getCourse = getCourse;
  })(CourseHelpers || (CourseHelpers = {}));

  // vendor/HorseTypes.ts
  var Strategy = /* @__PURE__ */ ((Strategy2) => {
    Strategy2[Strategy2["Nige"] = 1] = "Nige";
    Strategy2[Strategy2["Senkou"] = 2] = "Senkou";
    Strategy2[Strategy2["Sasi"] = 3] = "Sasi";
    Strategy2[Strategy2["Oikomi"] = 4] = "Oikomi";
    Strategy2[Strategy2["Oonige"] = 5] = "Oonige";
    return Strategy2;
  })(Strategy || {});
  var StrategyHelpers;
  ((StrategyHelpers2) => {
    function assertIsStrategy(strategy) {
      strict(Strategy.hasOwnProperty(strategy));
    }
    StrategyHelpers2.assertIsStrategy = assertIsStrategy;
    function strategyMatches(s1, s2) {
      return s1 == s2 || s1 == 1 /* Nige */ && s2 == 5 /* Oonige */ || s1 == 5 /* Oonige */ && s2 == 1 /* Nige */;
    }
    StrategyHelpers2.strategyMatches = strategyMatches;
  })(StrategyHelpers || (StrategyHelpers = {}));

  // vendor/Random.ts
  var Rule30CARng = class {
    constructor(seedLo, seedHi = 0) {
      // for very slightly better statistical properties
      //
      //     int32() {
      //         let k = 0;
      //         for (let i = 0; i < 32; ++i) {
      //             k = (k << 1) | (this.lo & 1);
      //             this.step();
      //         }
      //         return k >>> 0;
      //     }
      //
      // (obviously, would also have to also change random() to use int32())
      // this is about 3× slower
      this.int32 = this.int32_first;
      this.hi = seedHi >>> 0;
      this.lo = seedLo >>> 0;
    }
    step() {
      let rot = this.hi >>> 31;
      const rolhi = this.hi << 1 | this.lo >>> 31;
      const rollo = this.lo << 1 | rot;
      rot = this.hi << 31;
      const rorhi = this.hi >>> 1 | this.lo << 31;
      const rorlo = this.lo >>> 1 | rot;
      this.hi = rorhi ^ (this.hi | rolhi);
      this.lo = rorlo ^ (this.lo | rollo);
    }
    // NB. when sampling multiple bits it is MUCH BETTER to generate two integers at once like this
    // generating just `x` fails a PractRand FPF test at 4mb while using both is good until Node runs out of memory (“suspicious” DC6
    // result at 16mb)
    // why? i have no idea. it's convenient for the floats, at least. but you'd think it would be worse since the output should be more
    // correlated this way. who knows.
    // incidentally, there's a huge amount of design space here to explore which i have barely scratched the surface of. what bits to
    // sample, whether to sample both halves (hi and lo) of the state or just one, etc.
    // the current implementation has been arrived at experimentally using PractRand but is by no means the optimal design
    // oddly enough trying to make use of both hi and lo tends to make the results significantly worse, but it doesn't seem to matter much
    // which one is used. my initial thought was to use only lo since the right half of rule 30 is well-known to be more chaotic than the
    // left half. however hi does slightly better in practice, with no anomalies until 16mb. i suppose since it's circular the usual
    // left/right separation of rule 30 doesn't really apply?
    // ideally, it would be nice to get down to something that has good enough randomness but generates 8 bits per CA step instead of 4
    pair() {
      let x = 0 >>> 0, y = 0 >>> 0;
      for (let i = 0; i < 16; ++i) {
        x = x << 2 | (this.hi & 65536) >>> 15 | this.hi & 1;
        y = y << 2 | (this.hi & 16777216) >>> 23 | (this.hi & 256) >>> 8;
        this.step();
      }
      return [x, y];
    }
    int32_first() {
      let [x, y] = this.pair();
      this.next = y;
      this.int32 = this.int32_second;
      return x;
    }
    int32_second() {
      this.int32 = this.int32_first;
      return this.next;
    }
    random() {
      const MASK_HI = 67108863 >>> 0;
      const MASK_LO = 134217727 >>> 0;
      const EXP = 134217728;
      const MANT = 9007199254740992;
      const [hi, lo] = this.pair();
      return ((hi & MASK_HI) * EXP + (lo & MASK_LO)) / MANT;
    }
    uniform(upper) {
      const mask = -1 >>> Math.clz32(upper - 1 | 1);
      let n = 0;
      do {
        n = this.int32() & mask;
      } while (n >= upper);
      return n;
    }
  };

  // vendor/RaceSolver.ts
  var Speed;
  ((Speed2) => {
    Speed2.StrategyPhaseCoefficient = Object.freeze(
      [
        [],
        // strategies start numbered at 1
        [1, 0.98, 0.962],
        [0.978, 0.991, 0.975],
        [0.938, 0.998, 0.994],
        [0.931, 1, 1],
        [1.063, 0.962, 0.95]
      ].map((a) => Object.freeze(a))
    );
    Speed2.DistanceProficiencyModifier = Object.freeze([
      1.05,
      1,
      0.9,
      0.8,
      0.6,
      0.4,
      0.2,
      0.1
    ]);
  })(Speed || (Speed = {}));
  function baseSpeed(course) {
    return 20 - (course.distance - 2e3) / 1e3;
  }
  function baseTargetSpeed(horse, course, phase) {
    return baseSpeed(course) * Speed.StrategyPhaseCoefficient[horse.strategy][phase] + +(phase == 2) * Math.sqrt(500 * horse.speed) * Speed.DistanceProficiencyModifier[horse.distanceAptitude] * 2e-3;
  }
  function lastSpurtSpeed(horse, course) {
    let v = (baseTargetSpeed(horse, course, 2) + 0.01 * baseSpeed(course)) * 1.05 + Math.sqrt(500 * horse.speed) * Speed.DistanceProficiencyModifier[horse.distanceAptitude] * 2e-3 + Math.pow(450 * horse.guts, 0.597) * 1e-4;
    return v;
  }
  var Acceleration;
  ((Acceleration2) => {
    Acceleration2.StrategyPhaseCoefficient = Object.freeze(
      [
        [],
        [1, 1, 0.996],
        [0.985, 1, 0.996],
        [0.975, 1, 1],
        [0.945, 1, 0.997],
        [1.17, 0.94, 0.956]
      ].map((a) => Object.freeze(a))
    );
    Acceleration2.GroundTypeProficiencyModifier = Object.freeze([
      1.05,
      1,
      0.9,
      0.8,
      0.7,
      0.5,
      0.3,
      0.1
    ]);
    Acceleration2.DistanceProficiencyModifier = Object.freeze([
      1,
      1,
      1,
      1,
      1,
      0.6,
      0.5,
      0.4
    ]);
  })(Acceleration || (Acceleration = {}));
  var BaseAccel = 6e-4;
  var UphillBaseAccel = 4e-4;
  function baseAccel(baseAccel2, horse, phase) {
    return baseAccel2 * Math.sqrt(500 * horse.power) * Acceleration.StrategyPhaseCoefficient[horse.strategy][phase] * Acceleration.GroundTypeProficiencyModifier[horse.surfaceAptitude] * Acceleration.DistanceProficiencyModifier[horse.distanceAptitude];
  }
  var PhaseDeceleration = [-1.2, -0.8, -1];
  var PositionKeep;
  ((PositionKeep2) => {
    PositionKeep2.BaseMinimumThreshold = Object.freeze([0, 0, 3, 6.5, 7.5]);
    PositionKeep2.BaseMaximumThreshold = Object.freeze([0, 0, 5, 7, 8]);
    function courseFactor(distance) {
      return 8e-4 * (distance - 1e3) + 1;
    }
    PositionKeep2.courseFactor = courseFactor;
    function minThreshold(strategy, distance) {
      return PositionKeep2.BaseMinimumThreshold[strategy] * (strategy == 2 /* Senkou */ ? 1 : courseFactor(distance));
    }
    PositionKeep2.minThreshold = minThreshold;
    function maxThreshold(strategy, distance) {
      return PositionKeep2.BaseMaximumThreshold[strategy] * courseFactor(distance);
    }
    PositionKeep2.maxThreshold = maxThreshold;
  })(PositionKeep || (PositionKeep = {}));
  var Timer = class {
    constructor(t) {
      this.t = t;
    }
  };
  var CompensatedAccumulator = class {
    constructor(acc, err = 0) {
      this.acc = acc;
      this.err = err;
    }
    add(n) {
      const t = this.acc + n;
      if (Math.abs(this.acc) >= Math.abs(n)) {
        this.err += this.acc - t + n;
      } else {
        this.err += n - t + this.acc;
      }
      this.acc = t;
    }
  };
  var SkillType = /* @__PURE__ */ ((SkillType2) => {
    SkillType2[SkillType2["Noop"] = 0] = "Noop";
    SkillType2[SkillType2["SpeedUp"] = 1] = "SpeedUp";
    SkillType2[SkillType2["StaminaUp"] = 2] = "StaminaUp";
    SkillType2[SkillType2["PowerUp"] = 3] = "PowerUp";
    SkillType2[SkillType2["GutsUp"] = 4] = "GutsUp";
    SkillType2[SkillType2["WisdomUp"] = 5] = "WisdomUp";
    SkillType2[SkillType2["Recovery"] = 9] = "Recovery";
    SkillType2[SkillType2["MultiplyStartDelay"] = 10] = "MultiplyStartDelay";
    SkillType2[SkillType2["ExtendKakari"] = 13] = "ExtendKakari";
    SkillType2[SkillType2["SetStartDelay"] = 14] = "SetStartDelay";
    SkillType2[SkillType2["CurrentSpeed"] = 21] = "CurrentSpeed";
    SkillType2[SkillType2["CurrentSpeedWithNaturalDeceleration"] = 22] = "CurrentSpeedWithNaturalDeceleration";
    SkillType2[SkillType2["TargetSpeed"] = 27] = "TargetSpeed";
    SkillType2[SkillType2["ModifyKakariChance"] = 29] = "ModifyKakariChance";
    SkillType2[SkillType2["Accel"] = 31] = "Accel";
    SkillType2[SkillType2["ActivateRandomGold"] = 37] = "ActivateRandomGold";
    SkillType2[SkillType2["ExtendEvolvedDuration"] = 42] = "ExtendEvolvedDuration";
    return SkillType2;
  })(SkillType || {});
  function noop(x) {
  }
  var RaceSolver = class {
    constructor(params) {
      this.horse = Object.assign({}, params.horse);
      this.course = params.course;
      this.hp = params.hp;
      this.pacer = params.pacer || null;
      this.rng = params.rng;
      this.pendingSkills = params.skills.slice();
      this.pendingRemoval = /* @__PURE__ */ new Set();
      this.usedSkills = /* @__PURE__ */ new Set();
      this.gorosiRng = new Rule30CARng(this.rng.int32());
      this.paceEffectRng = new Rule30CARng(this.rng.int32());
      this.timers = [];
      this.accumulatetime = this.getNewTimer();
      this.gateRoll = this.rng.uniform(12252240);
      this.randomLot = this.rng.uniform(100);
      this.phase = 0;
      this.nextPhaseTransition = CourseHelpers.phaseStart(
        this.course.distance,
        1
      );
      this.activeTargetSpeedSkills = [];
      this.activeCurrentSpeedSkills = [];
      this.activeAccelSkills = [];
      this.activateCount = [0, 0, 0];
      this.activateCountHeal = 0;
      this.activateCountLastFrame = 0;
      this.onSkillActivate = params.onSkillActivate || noop;
      this.onSkillDeactivate = params.onSkillDeactivate || noop;
      this.sectionLength = this.course.distance / 24;
      this.isPaceDown = false;
      this.posKeepMinThreshold = PositionKeep.minThreshold(
        this.horse.strategy,
        this.course.distance
      );
      this.posKeepMaxThreshold = PositionKeep.maxThreshold(
        this.horse.strategy,
        this.course.distance
      );
      this.posKeepCooldown = this.getNewTimer();
      this.posKeepEnd = this.sectionLength * 5;
      this.posKeepSpeedCoef = 1;
      if (StrategyHelpers.strategyMatches(this.horse.strategy, 1 /* Nige */) || this.pacer == null) {
        this.updatePositionKeep = noop;
      } else {
        this.updatePositionKeep = this.updatePositionKeepNonNige;
      }
      this.modifiers = {
        targetSpeed: new CompensatedAccumulator(0),
        currentSpeed: new CompensatedAccumulator(0),
        accel: new CompensatedAccumulator(0),
        oneFrameAccel: 0,
        specialSkillDurationScaling: 1,
        kakariChance: 0
      };
      this.startDelay = 0.1 * this.rng.random();
      if (this.pacer) {
        this.pacer.startDelay = 0;
      }
      this.pos = 0;
      this.accel = 0;
      this.currentSpeed = 3;
      this.targetSpeed = 0.85 * baseSpeed(this.course);
      this.processSkillActivations();
      this.minSpeed = 0.85 * baseSpeed(this.course) + Math.sqrt(200 * this.horse.guts) * 1e-3;
      this.startDash = true;
      this.modifiers.accel.add(24);
      this.initHills();
      this.baseTargetSpeed = [0, 1, 2].map(
        (phase) => baseTargetSpeed(this.horse, this.course, phase)
      );
      this.lastSpurtSpeed = lastSpurtSpeed(this.horse, this.course);
      this.lastSpurtTransition = -1;
      this.kakariStart = (2 + this.rng.uniform(7)) * this.sectionLength;
      if (this.rng.random() > Math.pow(0.65 / Math.log10(0.1 * this.horse.wisdom + 1), 2) + this.modifiers.kakariChance) {
        this.kakariStart = this.course.distance + 9999;
      }
      this.kakariDuration = 3 * [
        0,
        this.rng.random(),
        this.rng.random(),
        this.rng.random(),
        1
      ].findIndex((x) => x > 0.45);
      this.kakariTimer = this.getNewTimer();
      this.isKakari = false;
      this.temptationCount = 0;
      this.sectionModifier = Array.from({ length: 24 }, () => {
        const max = this.horse.wisdom / 5500 * Math.log10(this.horse.wisdom * 0.1);
        const factor = (max - 0.65 + this.rng.random() * 0.65) / 100;
        return baseSpeed(this.course) * factor;
      });
      this.sectionModifier.push(0);
      this.hp.init(this.horse);
      this.baseAccel = [0, 1, 2, 0, 1, 2].map(
        (phase, i) => baseAccel(i > 2 ? UphillBaseAccel : BaseAccel, this.horse, phase)
      );
    }
    initHills() {
      strict(
        CourseHelpers.isSortedByStart(this.course.slopes),
        "slopes must be sorted by start location"
      );
      this.nHills = this.course.slopes.length;
      this.hillStart = this.course.slopes.map((s) => s.start).reverse();
      this.hillEnd = this.course.slopes.map((s) => s.start + s.length).reverse();
      this.hillIdx = -1;
      this.hillRng = this.course.slopes.map(
        (_) => new Rule30CARng(this.rng.int32(), this.rng.int32())
      );
      this.downhillTimer = this.getNewTimer();
      if (this.hillStart.length > 0 && this.hillStart[this.hillStart.length - 1] == 0) {
        this.hillIdx = 0;
        this.slopePer = this.course.slopes[0].slope;
        this.downhillTimer.t = 0;
        this.downhillCheck(this.hillRng[0].random());
        this.hillStart.pop();
      } else {
        this.slopePer = 0;
      }
    }
    getNewTimer(t = 0) {
      const tm = new Timer(t);
      this.timers.push(tm);
      return tm;
    }
    getMaxSpeed() {
      if (this.startDash) {
        return Math.min(this.targetSpeed, 0.85 * baseSpeed(this.course));
      } else if (this.currentSpeed + this.modifiers.oneFrameAccel > this.targetSpeed) {
        return 9999;
      } else {
        return this.targetSpeed;
      }
    }
    step(dt) {
      if (this.accumulatetime.t < this.startDelay) {
        const partialFrame = this.startDelay - this.accumulatetime.t;
        if (partialFrame < dt) {
          this.timers.forEach((tm) => tm.t += partialFrame);
          dt -= partialFrame;
        } else {
          this.timers.forEach((tm) => tm.t += dt);
          return;
        }
      }
      if (this.pos < this.posKeepEnd && this.pacer != null) {
        this.pacer.step(dt);
      }
      const halfv = Math.min(
        this.currentSpeed + 0.5 * dt * this.accel,
        this.getMaxSpeed()
      );
      const displacement = halfv + this.modifiers.currentSpeed.acc + this.modifiers.currentSpeed.err;
      this.pos += displacement * dt;
      this.hp.tick(this, dt);
      this.timers.forEach((tm) => tm.t += dt);
      this.updateHills();
      this.updatePhase();
      this.processSkillActivations();
      this.updateKakari();
      this.updatePositionKeep();
      this.updateLastSpurtState();
      this.updateTargetSpeed();
      this.applyForces();
      this.currentSpeed = Math.min(
        halfv + 0.5 * dt * this.accel + this.modifiers.oneFrameAccel,
        this.getMaxSpeed()
      );
      if (!this.startDash && this.currentSpeed < this.minSpeed) {
        this.currentSpeed = this.minSpeed;
      } else if (this.startDash && this.currentSpeed >= 0.85 * baseSpeed(this.course)) {
        this.startDash = false;
        this.modifiers.accel.add(-24);
      }
      this.modifiers.oneFrameAccel = 0;
    }
    updateKakari() {
      if (this.temptationCount == 0 && this.pos >= this.kakariStart) {
        this.isKakari = true;
        this.temptationCount = 1;
        this.kakariTimer.t = -this.kakariDuration;
        this.onSkillActivate(this, "kakari", 1 /* Self */);
      } else if (this.isKakari && this.kakariTimer.t >= 0) {
        this.isKakari = false;
        this.onSkillDeactivate(this, "kakari", 1 /* Self */);
      }
    }
    updatePositionKeepNonNige() {
      if (this.pos >= this.posKeepEnd) {
        this.isPaceDown = false;
        this.posKeepSpeedCoef = 1;
        this.updatePositionKeep = noop;
      } else if (this.isPaceDown) {
        if (this.pacer.pos - this.pos > this.posKeepEffectExitDistance || this.pos - this.posKeepEffectStart > this.sectionLength || this.activeTargetSpeedSkills.length > 0 || this.activeCurrentSpeedSkills.length > 0 || this.isKakari) {
          this.isPaceDown = false;
          this.posKeepCooldown.t = -3;
          this.posKeepSpeedCoef = 1;
        }
      } else if (this.pacer.pos - this.pos < this.posKeepMinThreshold && this.activeTargetSpeedSkills.length == 0 && this.activeCurrentSpeedSkills.length == 0 && !this.isKakari && this.posKeepCooldown.t >= 0) {
        this.isPaceDown = true;
        this.posKeepEffectStart = this.pos;
        const min = this.posKeepMinThreshold;
        const max = this.phase == 1 ? min + 0.5 * (this.posKeepMaxThreshold - min) : this.posKeepMaxThreshold;
        this.posKeepEffectExitDistance = min + this.paceEffectRng.random() * (max - min);
        this.posKeepSpeedCoef = this.phase == 1 ? 0.945 : 0.915;
      }
    }
    updateLastSpurtState() {
      if (this.isLastSpurt || this.phase < 2) return;
      if (this.lastSpurtTransition == -1) {
        const v = this.hp.getLastSpurtPair(
          this,
          this.lastSpurtSpeed,
          this.baseTargetSpeed[2]
        );
        this.lastSpurtTransition = v[0];
        this.lastSpurtSpeed = v[1];
      }
      if (this.pos >= this.lastSpurtTransition) {
        this.isLastSpurt = true;
      }
    }
    updateTargetSpeed() {
      if (!this.hp.hasRemainingHp()) {
        this.targetSpeed = this.minSpeed;
      } else if (this.isLastSpurt) {
        this.targetSpeed = this.lastSpurtSpeed;
      } else {
        this.targetSpeed = this.baseTargetSpeed[this.phase] * this.posKeepSpeedCoef;
      }
      this.targetSpeed += this.sectionModifier[Math.floor(this.pos / this.sectionLength)];
      this.targetSpeed += this.modifiers.targetSpeed.acc + this.modifiers.targetSpeed.err;
      if (this.isDownhillMode) {
        this.targetSpeed += 0.3 + this.slopePer / 1e5;
      } else if (this.hillIdx != -1 && this.slopePer > 0) {
        this.targetSpeed -= this.slopePer / 1e4 * 200 / this.horse.power;
        this.targetSpeed = Math.max(this.targetSpeed, this.minSpeed);
      }
    }
    applyForces() {
      if (!this.hp.hasRemainingHp()) {
        this.accel = -1.2;
        return;
      }
      if (this.currentSpeed > this.targetSpeed) {
        this.accel = this.isPaceDown ? -0.5 : PhaseDeceleration[this.phase];
        return;
      }
      this.accel = this.baseAccel[+(this.slopePer > 0) * 3 + this.phase];
      this.accel += this.modifiers.accel.acc + this.modifiers.accel.err;
    }
    downhillCheck(roll) {
      if (this.slopePer < 0 && roll < this.horse.wisdom * 4e-4) {
        this.onSkillActivate(this, "downhill", 1 /* Self */);
        this.isDownhillMode = true;
      }
    }
    updateHills() {
      if (this.hillIdx == -1 && this.hillStart.length > 0 && this.pos >= this.hillStart[this.hillStart.length - 1]) {
        this.hillIdx = this.nHills - this.hillStart.length;
        this.slopePer = this.course.slopes[this.hillIdx].slope;
        this.downhillTimer.t = 0;
        this.downhillCheck(this.hillRng[this.hillIdx].random());
        this.hillStart.pop();
      } else if (this.hillIdx != -1 && this.hillEnd.length > 0 && this.pos > this.hillEnd[this.hillEnd.length - 1]) {
        this.hillIdx = -1;
        this.slopePer = 0;
        this.hillEnd.pop();
        if (this.isDownhillMode)
          this.onSkillDeactivate(this, "downhill", 1 /* Self */);
        this.isDownhillMode = false;
      }
      if (this.downhillTimer.t >= 1 && this.hillIdx != -1) {
        const roll = this.hillRng[this.hillIdx].random();
        if (this.isDownhillMode && roll > 0.8) {
          this.onSkillDeactivate(this, "downhill", 1 /* Self */);
          this.isDownhillMode = false;
        } else if (!this.isDownhillMode) {
          this.downhillCheck(roll);
        }
        this.downhillTimer.t = 0;
      }
    }
    updatePhase() {
      if (this.pos >= this.nextPhaseTransition && this.phase < 2) {
        ++this.phase;
        this.nextPhaseTransition = CourseHelpers.phaseStart(
          this.course.distance,
          this.phase + 1
        );
      }
    }
    processSkillActivations() {
      for (let i = this.activeTargetSpeedSkills.length; --i >= 0; ) {
        const s = this.activeTargetSpeedSkills[i];
        if (s.durationTimer.t >= 0) {
          this.activeTargetSpeedSkills.splice(i, 1);
          this.modifiers.targetSpeed.add(-s.modifier);
          this.onSkillDeactivate(this, s.skillId, s.perspective);
        }
      }
      for (let i = this.activeCurrentSpeedSkills.length; --i >= 0; ) {
        const s = this.activeCurrentSpeedSkills[i];
        if (s.durationTimer.t >= 0) {
          this.activeCurrentSpeedSkills.splice(i, 1);
          this.modifiers.currentSpeed.add(-s.modifier);
          if (s.naturalDeceleration) {
            this.modifiers.oneFrameAccel += s.modifier;
          }
          this.onSkillDeactivate(this, s.skillId, s.perspective);
        }
      }
      for (let i = this.activeAccelSkills.length; --i >= 0; ) {
        const s = this.activeAccelSkills[i];
        if (s.durationTimer.t >= 0) {
          this.activeAccelSkills.splice(i, 1);
          this.modifiers.accel.add(-s.modifier);
          this.onSkillDeactivate(this, s.skillId, s.perspective);
        }
      }
      let activateCountThisFrame = 0;
      for (let i = this.pendingSkills.length; --i >= 0; ) {
        const s = this.pendingSkills[i];
        if (this.pos >= s.trigger.end || this.pendingRemoval.has(s.skillId)) {
          this.pendingSkills.splice(i, 1);
          this.pendingRemoval.delete(s.skillId);
        } else if (this.pos >= s.trigger.start && s.extraCondition(this)) {
          this.activateSkill(s);
          this.pendingSkills.splice(i, 1);
          if (s.skillId != "asitame" && s.skillId != "staminasyoubu")
            ++activateCountThisFrame;
        }
      }
      this.activateCountLastFrame = activateCountThisFrame;
    }
    activateSkill(s) {
      s.effects.sort((a, b) => +(a.type == 42) - +(b.type == 42)).forEach((ef) => {
        const scaledDuration = ef.baseDuration * (this.course.distance / 1e3) * (s.rarity == 6 /* Evolution */ ? this.modifiers.specialSkillDurationScaling : 1);
        switch (ef.type) {
          case 0 /* Noop */:
            break;
          case 1 /* SpeedUp */:
            this.horse.speed = Math.max(this.horse.speed + ef.modifier, 1);
            break;
          case 2 /* StaminaUp */:
            this.horse.stamina = Math.max(this.horse.stamina + ef.modifier, 1);
            this.horse.rawStamina = Math.max(
              this.horse.rawStamina + ef.modifier,
              1
            );
            break;
          case 3 /* PowerUp */:
            this.horse.power = Math.max(this.horse.power + ef.modifier, 1);
            break;
          case 4 /* GutsUp */:
            this.horse.guts = Math.max(this.horse.guts + ef.modifier, 1);
            break;
          case 5 /* WisdomUp */:
            this.horse.wisdom = Math.max(this.horse.wisdom + ef.modifier, 1);
            break;
          case 10 /* MultiplyStartDelay */:
            this.startDelay *= ef.modifier;
            break;
          case 13 /* ExtendKakari */:
            if (this.isKakari) this.kakariTimer.t -= ef.modifier;
            break;
          case 14 /* SetStartDelay */:
            this.startDelay = ef.modifier;
            break;
          case 27 /* TargetSpeed */:
            this.modifiers.targetSpeed.add(ef.modifier);
            this.activeTargetSpeedSkills.push({
              skillId: s.skillId,
              perspective: s.perspective,
              durationTimer: this.getNewTimer(-scaledDuration),
              modifier: ef.modifier
            });
            break;
          case 29 /* ModifyKakariChance */:
            this.modifiers.kakariChance += ef.modifier / 100;
            break;
          case 31 /* Accel */:
            this.modifiers.accel.add(ef.modifier);
            this.activeAccelSkills.push({
              skillId: s.skillId,
              perspective: s.perspective,
              durationTimer: this.getNewTimer(-scaledDuration),
              modifier: ef.modifier
            });
            break;
          case 21 /* CurrentSpeed */:
          case 22 /* CurrentSpeedWithNaturalDeceleration */:
            this.modifiers.currentSpeed.add(ef.modifier);
            this.activeCurrentSpeedSkills.push({
              skillId: s.skillId,
              perspective: s.perspective,
              durationTimer: this.getNewTimer(-scaledDuration),
              modifier: ef.modifier,
              naturalDeceleration: ef.type == 22 /* CurrentSpeedWithNaturalDeceleration */
            });
            break;
          case 9 /* Recovery */:
            if (s.perspective == 1 /* Self */) ++this.activateCountHeal;
            this.hp.recover(ef.modifier);
            if (this.phase >= 2 && !this.isLastSpurt) {
              this.lastSpurtTransition = -1;
              this.updateLastSpurtState();
            }
            break;
          case 37 /* ActivateRandomGold */:
            this.doActivateRandomGold(ef.modifier);
            break;
          case 42 /* ExtendEvolvedDuration */:
            this.modifiers.specialSkillDurationScaling = ef.modifier;
            break;
        }
      });
      if (s.perspective == 1 /* Self */) ++this.activateCount[this.phase];
      this.usedSkills.add(s.skillId);
      this.onSkillActivate(this, s.skillId, s.perspective);
    }
    doActivateRandomGold(ngolds) {
      const goldIndices = this.pendingSkills.reduce((acc, skill, i) => {
        if ((skill.rarity == 2 /* Gold */ || skill.rarity == 6 /* Evolution */) && skill.effects.every((ef) => ef.type > 5 /* WisdomUp */))
          acc.push(i);
        return acc;
      }, []);
      for (let i = goldIndices.length; --i >= 0; ) {
        const j = this.gorosiRng.uniform(i + 1);
        [goldIndices[i], goldIndices[j]] = [goldIndices[j], goldIndices[i]];
      }
      for (let i = 0; i < Math.min(ngolds, goldIndices.length); ++i) {
        const s = this.pendingSkills[goldIndices[i]];
        this.activateSkill(s);
        this.pendingRemoval.add(s.skillId);
      }
    }
    // deactivate any skills that haven't finished their durations yet (intended to be called at the end of a simulation, when a skill
    // might have activated towards the end of the race and the race finished before the skill's duration)
    cleanup() {
      const callDeactivateHook = (s) => {
        this.onSkillDeactivate(this, s.skillId, s.perspective);
      };
      this.activeTargetSpeedSkills.forEach(callDeactivateHook);
      this.activeCurrentSpeedSkills.forEach(callDeactivateHook);
      this.activeAccelSkills.forEach(callDeactivateHook);
      if (this.isDownhillMode)
        this.onSkillDeactivate(this, "downhill", 1 /* Self */);
    }
  };

  // vendor/Region.ts
  var Region = class _Region {
    constructor(start, end) {
      this.start = start;
      this.end = end;
    }
    intersect(other) {
      const start = Math.max(this.start, other.start);
      const end = Math.min(this.end, other.end);
      if (end <= start) {
        return new _Region(-1, -1);
      } else {
        return new _Region(start, end);
      }
    }
    fullyContains(other) {
      return this.start <= other.start && this.end >= other.end;
    }
  };
  var RegionList = class _RegionList extends Array {
    rmap(f) {
      const out = new _RegionList();
      this.forEach((r) => {
        const newr = f(r);
        if (Array.isArray(newr)) {
          newr.forEach((nr) => {
            if (nr.start > -1) {
              out.push(nr);
            }
          });
        } else if (newr.start > -1) {
          out.push(newr);
        }
      });
      return out;
    }
    union(other) {
      const u = [];
      const r = new _RegionList();
      u.push.apply(u, this);
      u.push.apply(u, other);
      if (u.length == 0) {
        return r;
      }
      u.sort((a, b) => a.start - b.start);
      r.push(u.reduce((a, b) => {
        if (a.fullyContains(b)) {
          return a;
        } else if (a.start <= b.start && b.start < a.end) {
          return new Region(a.start, b.end);
        } else if (a.start < b.end && b.end <= a.end) {
          return new Region(b.start, a.end);
        } else {
          r.push(a);
          return b;
        }
      }));
      return r;
    }
  };

  // vendor/ActivationSamplePolicy.ts
  var ImmediatePolicy = Object.freeze({
    sample(regions, _0, _1) {
      return regions.slice(0, 1);
    },
    reconcile(other) {
      return other.reconcileImmediate(this);
    },
    reconcileImmediate(other) {
      return other;
    },
    reconcileDistributionRandom(other) {
      return other;
    },
    reconcileRandom(other) {
      return other;
    },
    reconcileStraightRandom(other) {
      return other;
    },
    reconcileAllCornerRandom(other) {
      return other;
    }
  });
  var RandomPolicy = Object.freeze({
    sample(regions, nsamples, rng) {
      if (regions.length == 0) {
        return [];
      }
      let acc = 0;
      const weights = regions.map((r) => acc += r.end - r.start);
      const samples = [];
      for (let i = 0; i < nsamples; ++i) {
        const threshold = rng.uniform(acc);
        const region = regions.find((_, i2) => weights[i2] > threshold);
        samples.push(region.start + rng.uniform(region.end - region.start - 10));
      }
      return samples.map((pos) => new Region(pos, pos + 10));
    },
    reconcile(other) {
      return other.reconcileRandom(this);
    },
    reconcileImmediate(_) {
      return this;
    },
    reconcileDistributionRandom(other) {
      return this;
    },
    reconcileRandom(other) {
      return other;
    },
    reconcileStraightRandom(other) {
      return other;
    },
    reconcileAllCornerRandom(other) {
      return other;
    }
  });
  var DistributionRandomPolicy = class {
    sample(regions, nsamples, rng) {
      if (regions.length == 0) {
        return [];
      }
      const range = regions.reduce((acc, r) => acc + r.end - r.start, 0);
      const rs = regions.slice().sort((a, b) => a.start - b.start);
      const randoms = this.distribution(range, nsamples, rng);
      const samples = [];
      for (let i = 0; i < nsamples; ++i) {
        let pos = randoms[i];
        for (let j = 0; ; j++) {
          pos += rs[j].start;
          if (pos > rs[j].end) {
            pos -= rs[j].end;
          } else {
            samples.push(new Region(pos, rs[j].end));
            break;
          }
        }
      }
      return samples;
    }
    reconcile(other) {
      return other.reconcileDistributionRandom(this);
    }
    reconcileImmediate(_) {
      return this;
    }
    reconcileDistributionRandom(other) {
      return this;
    }
    // this is probably not exactly the right thing to do either, but the true random conditions do need to place a fixed trigger
    // statically ahead of time, uninfluenced by us. this means that the only alternatives are 1) this condition is coincidentally
    // fulfilled during the static random trigger or 2) the skill does not activate at all.
    // since the latter is not particularly interesting, it's safe to just ignore this sample policy and use only the true random one.
    reconcileRandom(other) {
      return other;
    }
    reconcileStraightRandom(other) {
      return other;
    }
    reconcileAllCornerRandom(other) {
      return other;
    }
  };
  var UniformRandomPolicy = class extends DistributionRandomPolicy {
    constructor() {
      super();
    }
    distribution(upper, nsamples, rng) {
      const nums = [];
      for (let i = 0; i < nsamples; ++i) {
        nums.push(rng.uniform(upper));
      }
      return nums;
    }
  };
  var LogNormalRandomPolicy = class extends DistributionRandomPolicy {
    constructor(mu, sigma) {
      super();
      this.mu = mu;
      this.sigma = sigma;
    }
    distribution(upper, nsamples, rng) {
      let nums = [], min = Infinity, max = 0;
      const halfn = Math.ceil(nsamples / 2);
      for (let i = 0; i < halfn; ++i) {
        let x, y, r2;
        do {
          x = rng.random() * 2 - 1;
          y = rng.random() * 2 - 1;
          r2 = x * x + y * y;
        } while (r2 == 0 || r2 >= 1);
        const m = Math.sqrt(-2 * Math.log(r2) / r2) * this.sigma;
        const a = Math.exp(x * m + this.mu);
        const b = Math.exp(y * m + this.mu);
        min = Math.min(min, a, b);
        max = Math.max(max, a, b);
        nums.push(a, b);
      }
      const range = max - min;
      return nums.map((n) => Math.floor(upper * (n - min) / range));
    }
  };
  var ErlangRandomPolicy = class extends DistributionRandomPolicy {
    constructor(k, lambda) {
      super();
      this.k = k;
      this.lambda = lambda;
    }
    distribution(upper, nsamples, rng) {
      const nums = [];
      let min = Infinity, max = 0;
      for (let i = 0; i < nsamples; ++i) {
        let u = 1;
        for (let j = 0; j < this.k; ++j) {
          u *= rng.random();
        }
        const n = -Math.log(u) / this.lambda;
        min = Math.min(min, n);
        max = Math.max(max, n);
        nums.push(n);
      }
      const range = nsamples == 1 ? 18 : max - min;
      return nums.map((n) => Math.floor(upper * (n - min) / range));
    }
  };
  var StraightRandomPolicy = Object.freeze({
    sample(regions, nsamples, rng) {
      if (regions.length == 0) {
        return [];
      }
      const samples = [];
      for (let i = 0; i < nsamples; ++i) {
        const r = regions[rng.uniform(regions.length)];
        samples.push(r.start + rng.uniform(r.end - r.start - 10));
      }
      return samples.map((pos) => new Region(pos, pos + 10));
    },
    reconcile(other) {
      return other.reconcileStraightRandom(this);
    },
    reconcileImmediate(_) {
      return this;
    },
    reconcileDistributionRandom(_) {
      return this;
    },
    reconcileRandom(_) {
      return this;
    },
    reconcileStraightRandom(other) {
      return other;
    },
    reconcileAllCornerRandom(other) {
      throw new Error("cannot reconcile StraightRandomPolicy with AllCornerRandomPolicy");
    }
  });
  var AllCornerRandomPolicy = Object.freeze({
    placeTriggers(regions, rng) {
      const triggers = [];
      const candidates = regions.slice();
      candidates.sort((a, b) => a.start - b.start);
      while (triggers.length < 4 && candidates.length > 0) {
        const ci = rng.uniform(candidates.length);
        const c = candidates[ci];
        const start = c.start + rng.uniform(c.end - c.start - 10);
        if (start + 20 <= c.end) {
          candidates.splice(ci, 1, new Region(start + 10, c.end));
        } else {
          candidates.splice(ci, 1);
        }
        candidates.splice(0, ci);
        triggers.push(start);
      }
      return new Region(triggers[0], triggers[0] + 10);
    },
    sample(regions, nsamples, rng) {
      const samples = [];
      for (let i = 0; i < nsamples; ++i) {
        samples.push(this.placeTriggers(regions, rng));
      }
      return samples;
    },
    reconcile(other) {
      return other.reconcileAllCornerRandom(this);
    },
    reconcileImmediate(_) {
      return this;
    },
    reconcileDistributionRandom(_) {
      return this;
    },
    reconcileRandom(_) {
      return this;
    },
    reconcileStraightRandom(_) {
      throw new Error("cannot reconcile StraightRandomPolicy with AllCornerRandomPolicy");
    },
    reconcileAllCornerRandom(_) {
      return this;
    }
  });

  // vendor/ActivationConditions.ts
  function kTrue(_) {
    return true;
  }
  function withDefaultCond(r) {
    if (r instanceof RegionList) {
      return [r, kTrue];
    }
    return r;
  }
  var EqOperator = class {
    constructor(condition, argument) {
      this.condition = condition;
      this.argument = argument;
      this.samplePolicy = condition.samplePolicy;
    }
    apply(regions, course, horse, extra) {
      return withDefaultCond(
        this.condition.filterEq(regions, this.argument, course, horse, extra)
      );
    }
  };
  var NeqOperator = class {
    constructor(condition, argument) {
      this.condition = condition;
      this.argument = argument;
      this.samplePolicy = condition.samplePolicy;
    }
    apply(regions, course, horse, extra) {
      return withDefaultCond(
        this.condition.filterNeq(regions, this.argument, course, horse, extra)
      );
    }
  };
  var LtOperator = class {
    constructor(condition, argument) {
      this.condition = condition;
      this.argument = argument;
      this.samplePolicy = condition.samplePolicy;
    }
    apply(regions, course, horse, extra) {
      return withDefaultCond(
        this.condition.filterLt(regions, this.argument, course, horse, extra)
      );
    }
  };
  var LteOperator = class {
    constructor(condition, argument) {
      this.condition = condition;
      this.argument = argument;
      this.samplePolicy = condition.samplePolicy;
    }
    apply(regions, course, horse, extra) {
      return withDefaultCond(
        this.condition.filterLte(regions, this.argument, course, horse, extra)
      );
    }
  };
  var GtOperator = class {
    constructor(condition, argument) {
      this.condition = condition;
      this.argument = argument;
      this.samplePolicy = condition.samplePolicy;
    }
    apply(regions, course, horse, extra) {
      return withDefaultCond(
        this.condition.filterGt(regions, this.argument, course, horse, extra)
      );
    }
  };
  var GteOperator = class {
    constructor(condition, argument) {
      this.condition = condition;
      this.argument = argument;
      this.samplePolicy = condition.samplePolicy;
    }
    apply(regions, course, horse, extra) {
      return withDefaultCond(
        this.condition.filterGte(regions, this.argument, course, horse, extra)
      );
    }
  };
  var AndOperator = class {
    constructor(left, right) {
      this.left = left;
      this.right = right;
      this.samplePolicy = left.samplePolicy.reconcile(right.samplePolicy);
    }
    apply(regions, course, horse, extra) {
      const [leftval, leftcond] = this.left.apply(regions, course, horse, extra);
      const [rightval, rightcond] = this.right.apply(
        leftval,
        course,
        horse,
        extra
      );
      if (leftcond === kTrue && rightcond === kTrue) {
        return [rightval, kTrue];
      }
      return [rightval, (s) => leftcond(s) && rightcond(s)];
    }
  };
  var OrOperator = class {
    constructor(left, right) {
      this.left = left;
      this.right = right;
      this.samplePolicy = left.samplePolicy.reconcile(right.samplePolicy);
    }
    apply(regions, course, horse, extra) {
      const [leftval, leftcond] = this.left.apply(regions, course, horse, extra);
      const [rightval, rightcond] = this.right.apply(
        regions,
        course,
        horse,
        extra
      );
      return [leftval.union(rightval), (s) => leftcond(s) || rightcond(s)];
    }
  };
  function notSupported(_0, _1, _2, _3, extra) {
    strict(false, "unsupported comparison");
    throw 0;
  }
  function noop2(regions, _1, _2, _3, extra) {
    return regions;
  }
  var noopAll = Object.freeze({
    filterEq: noop2,
    filterNeq: noop2,
    filterLt: noop2,
    filterLte: noop2,
    filterGt: noop2,
    filterGte: noop2
  });
  var noopImmediate = Object.freeze(
    Object.assign({ samplePolicy: ImmediatePolicy }, noopAll)
  );
  var noopRandom = Object.freeze(
    Object.assign({ samplePolicy: RandomPolicy }, noopAll)
  );
  var defaultImmediate = Object.freeze({
    samplePolicy: ImmediatePolicy,
    filterEq: notSupported,
    filterNeq: notSupported,
    filterLt: notSupported,
    filterLte: notSupported,
    filterGt: notSupported,
    filterGte: notSupported
  });
  function immediate(o) {
    return Object.assign({}, defaultImmediate, o);
  }
  var defaultRandom = Object.freeze({
    samplePolicy: RandomPolicy,
    filterEq: notSupported,
    filterNeq: notSupported,
    filterLt: notSupported,
    filterLte: notSupported,
    filterGt: notSupported,
    filterGte: notSupported
  });
  function random(o) {
    return Object.assign({}, defaultRandom, o);
  }
  function distributionRandomFactory(cls) {
    const cache = /* @__PURE__ */ Object.create(null);
    return function(...args) {
      const o = args.pop();
      const key = args.join(",");
      const policy = key in cache ? cache[key] : cache[key] = Object.freeze(new cls(...args));
      return Object.assign(
        {
          samplePolicy: policy,
          filterEq: notSupported,
          filterNeq: notSupported,
          filterLt: notSupported,
          filterLte: notSupported,
          filterGt: notSupported,
          filterGte: notSupported
        },
        o
      );
    };
  }
  var logNormalRandom = distributionRandomFactory(LogNormalRandomPolicy);
  var erlangRandom = distributionRandomFactory(ErlangRandomPolicy);
  var uniformRandom = distributionRandomFactory(UniformRandomPolicy);
  function noopErlangRandom(k, lambda) {
    return erlangRandom(k, lambda, noopAll);
  }
  var noopUniformRandom = uniformRandom(noopAll);
  function noopSectionRandom(start, end) {
    function sectionRandom(regions, _0, course, _1, extra) {
      const bounds = new Region(
        start * (course.distance / 24),
        end * (course.distance / 24)
      );
      return regions.rmap((r) => r.intersect(bounds));
    }
    return random({
      filterEq: sectionRandom,
      filterNeq: sectionRandom,
      filterLt: sectionRandom,
      filterLte: sectionRandom,
      filterGt: sectionRandom,
      filterGte: sectionRandom
    });
  }
  function valueFilter(getValue) {
    return immediate({
      filterEq(regions, value, course, horse, extra) {
        return getValue(course, horse, extra) == value ? regions : new RegionList();
      },
      filterNeq(regions, value, course, horse, extra) {
        return getValue(course, horse, extra) != value ? regions : new RegionList();
      },
      filterLt(regions, value, course, horse, extra) {
        return getValue(course, horse, extra) < value ? regions : new RegionList();
      },
      filterLte(regions, value, course, horse, extra) {
        return getValue(course, horse, extra) <= value ? regions : new RegionList();
      },
      filterGt(regions, value, course, horse, extra) {
        return getValue(course, horse, extra) > value ? regions : new RegionList();
      },
      filterGte(regions, value, course, horse, extra) {
        return getValue(course, horse, extra) >= value ? regions : new RegionList();
      }
    });
  }
  function orderFilter(getPos) {
    return immediate({
      filterEq(regions, arg, _0, _1, extra) {
        if (extra.orderRange != null) {
          const pos = getPos(arg, extra.numUmas);
          return pos >= extra.orderRange[0] && pos <= extra.orderRange[1] ? regions : new RegionList();
        }
        return regions;
      },
      filterNeq(regions, arg, _0, _1, extra) {
        if (extra.orderRange != null) {
          const pos = getPos(arg, extra.numUmas);
          return pos < extra.orderRange[0] || pos > extra.orderRange[1] ? regions : new RegionList();
        }
        return regions;
      },
      filterLt(regions, arg, course, _, extra) {
        if (extra.orderRange != null) {
          strict(
            1 <= extra.orderRange[0] && extra.orderRange[0] <= extra.orderRange[1]
          );
          const end = new Region(
            CourseHelpers.phaseStart(course.distance, 2) + 100,
            course.distance
          );
          const pos = getPos(arg, extra.numUmas);
          return extra.orderRange[0] < pos ? regions : regions.rmap((r) => r.intersect(end));
        }
        return regions;
      },
      filterLte(regions, arg, course, _, extra) {
        if (extra.orderRange != null) {
          strict(
            1 <= extra.orderRange[0] && extra.orderRange[0] <= extra.orderRange[1]
          );
          const end = new Region(
            CourseHelpers.phaseStart(course.distance, 2) + 100,
            course.distance
          );
          const pos = getPos(arg, extra.numUmas);
          return extra.orderRange[0] <= pos ? regions : regions.rmap((r) => r.intersect(end));
        }
        return regions;
      },
      filterGt(regions, arg, _0, _1, extra) {
        if (extra.orderRange != null) {
          strict(
            extra.orderRange[0] <= extra.orderRange[1] && extra.orderRange[1] <= extra.numUmas
          );
          const pos = getPos(arg, extra.numUmas);
          return pos < extra.orderRange[1] ? regions : new RegionList();
        }
        return regions;
      },
      filterGte(regions, arg, _0, _1, extra) {
        if (extra.orderRange != null) {
          strict(
            extra.orderRange[0] <= extra.orderRange[1] && extra.orderRange[1] <= extra.numUmas
          );
          const pos = getPos(arg, extra.numUmas);
          return pos <= extra.orderRange[1] ? regions : new RegionList();
        }
        return regions;
      }
    });
  }
  function orderInFilter(rate) {
    return immediate({
      filterEq(regions, one, _0, _1, extra) {
        strict(one == 1, "must be order_rate_inXX_continue==1");
        if (extra.orderRange != null) {
          strict(
            1 <= extra.orderRange[0] && extra.orderRange[0] <= extra.orderRange[1]
          );
          return extra.orderRange[0] <= Math.round(rate * extra.numUmas) ? regions : new RegionList();
        }
        return regions;
      }
    });
  }
  function orderOutFilter(rate) {
    return immediate({
      filterEq(regions, one, _0, _1, extra) {
        strict(one == 1, "must be order_rate_outXX_continue==1");
        if (extra.orderRange != null) {
          strict(
            extra.orderRange[0] <= extra.orderRange[1] && extra.orderRange[1] <= extra.numUmas
          );
          return Math.round(rate * extra.numUmas) <= extra.orderRange[1] ? regions : new RegionList();
        }
        return regions;
      }
    });
  }
  var Conditions = Object.freeze({
    accumulatetime: immediate({
      filterGte(regions, t, course, _, extra) {
        let allowedRegion;
        if ([
          "100302211",
          "100403111",
          "100501111",
          "101001211",
          "101002111",
          "101021",
          "101802111",
          "101901111",
          "102002211",
          "102302111",
          "103103211",
          "103203211",
          "103301111",
          "103501111",
          "103801211",
          "103802111",
          "103802121",
          "104002111",
          "104201211",
          "105201111",
          "105202211",
          "106003111",
          "106401111",
          "109302211",
          "110001111",
          "110001121",
          "110001211",
          "110602111",
          "110651",
          "112402111",
          "120681",
          "200401",
          "200441",
          "200442",
          "200521",
          "200831",
          "200861",
          "200891",
          "200921",
          "201011",
          "201012",
          "201021",
          "201022",
          "201071",
          "201072",
          "201091",
          "201092",
          "201141",
          "201142",
          "201201",
          "201202",
          "201271",
          "201272",
          "201302",
          "201401",
          "201402",
          "201491",
          "201492",
          "201591",
          "201592",
          "201651",
          "201652",
          "201661",
          "201662",
          "202301",
          "202302",
          "202303",
          "202351",
          "202352",
          "203601",
          "203602",
          "203861",
          "203862",
          "203871",
          "203872",
          "204001",
          "204002",
          "204041",
          "204042",
          "408011",
          "409051",
          "412011",
          "412031"
        ].indexOf(extra.skillId) > -1) {
          allowedRegion = new Region(0, course.distance);
        } else {
          const baseSpeed2 = 20 - (course.distance - 2e3) / 1e3;
          allowedRegion = new Region(0.85 * baseSpeed2 * t, course.distance);
        }
        return [
          regions.rmap((r) => r.intersect(allowedRegion)),
          (s) => s.accumulatetime.t >= t
        ];
      }
    }),
    activate_count_all: immediate({
      filterLte(regions, n, _0, _1, extra) {
        return [
          regions,
          (s) => s.activateCount.reduce((a, b) => a + b) <= n
        ];
      },
      filterGte(regions, n, _0, _1, extra) {
        return [
          regions,
          (s) => s.activateCount.reduce((a, b) => a + b) >= n
        ];
      }
    }),
    activate_count_end_after: immediate({
      filterGte(regions, n, _0, _1, extra) {
        return [regions, (s) => s.activateCount[2] >= n];
      }
    }),
    activate_count_heal: immediate({
      filterGte(regions, n, _0, _1, extra) {
        return [regions, (s) => s.activateCountHeal >= n];
      }
    }),
    activate_count_middle: immediate({
      filterGte(regions, n, _0, _1, extra) {
        return [regions, (s) => s.activateCount[1] >= n];
      }
    }),
    activate_count_start: immediate({
      filterGte(regions, n, _0, _1, extra) {
        return [regions, (s) => s.activateCount[0] >= n];
      }
    }),
    all_corner_random: {
      samplePolicy: AllCornerRandomPolicy,
      filterEq(regions, one, course, _, extra) {
        strict(one == 1, "must be all_corner_random==1");
        const corners = course.corners.map(
          (c) => new Region(c.start, c.start + c.length)
        );
        return regions.rmap((r) => corners.map((c) => r.intersect(c)));
      },
      filterNeq: notSupported,
      filterLt: notSupported,
      filterLte: notSupported,
      filterGt: notSupported,
      filterGte: notSupported
    },
    always: noopImmediate,
    // NB. since skill conditions are processed before any skill activations, stats here are base stats (i.e. greens are not included)
    base_power: valueFilter(
      (_, horse, extra) => horse.power
    ),
    base_speed: valueFilter(
      (_, horse, extra) => horse.speed
    ),
    base_stamina: valueFilter(
      (_, horse, extra) => horse.stamina
    ),
    base_guts: valueFilter(
      (_, horse, extra) => horse.guts
    ),
    base_wiz: valueFilter(
      (_, horse, extra) => horse.wisdom
    ),
    bashin_diff_behind: noopErlangRandom(3, 2),
    bashin_diff_infront: noopErlangRandom(3, 2),
    behind_near_lane_time: noopErlangRandom(3, 2),
    // NB. at least in theory _set1 should have a slightly more early-biased distribution since it's technically easier to activate, but I don't
    // really think it makes much of a difference. Same with blocked_front vs blocked_front_continuetime I suppose.
    behind_near_lane_time_set1: noopErlangRandom(3, 2),
    blocked_all_continuetime: noopErlangRandom(3, 2),
    blocked_front: noopErlangRandom(3, 2),
    blocked_front_continuetime: noopErlangRandom(3, 2),
    blocked_side_continuetime: noopErlangRandom(3, 2),
    change_order_onetime: noopErlangRandom(3, 2),
    change_order_up_end_after: erlangRandom(3, 2, {
      filterGte(regions, _0, course, _1, extra) {
        const bounds = new Region(
          CourseHelpers.phaseStart(course.distance, 2),
          course.distance
        );
        return regions.rmap((r) => r.intersect(bounds));
      }
    }),
    change_order_up_finalcorner_after: erlangRandom(3, 2, {
      filterGte(regions, _0, course, _1, extra) {
        strict(
          CourseHelpers.isSortedByStart(course.corners),
          "course corners must be sorted by start"
        );
        if (course.corners.length == 0) {
          return new RegionList();
        }
        const finalCornerStart = course.corners[course.corners.length - 1].start;
        const bounds = new Region(finalCornerStart, course.distance);
        return regions.rmap((r) => r.intersect(bounds));
      }
    }),
    change_order_up_middle: erlangRandom(3, 2, {
      filterGte(regions, _0, course, _1, extra) {
        const bounds = new Region(
          CourseHelpers.phaseStart(course.distance, 1),
          CourseHelpers.phaseEnd(course.distance, 1)
        );
        return regions.rmap((r) => r.intersect(bounds));
      }
    }),
    compete_fight_count: uniformRandom({
      filterGt(regions, _0, course, _1, extra) {
        strict(
          CourseHelpers.isSortedByStart(course.straights),
          "course straights must be sorted by start"
        );
        const lastStraight = course.straights[course.straights.length - 1];
        return regions.rmap((r) => r.intersect(lastStraight));
      }
    }),
    corner: immediate({
      filterEq(regions, cornerNum, course, _, extra) {
        strict(
          CourseHelpers.isSortedByStart(course.corners),
          "course corners must be sorted by start"
        );
        if (cornerNum == 0) {
          let lastEnd = 0;
          const nonCorners = course.corners.map((c) => {
            const r = new Region(lastEnd, c.start);
            lastEnd = c.start + c.length;
            return r;
          });
          if (lastEnd != course.distance) {
            nonCorners.push(new Region(lastEnd, course.distance));
          }
          return regions.rmap((r) => nonCorners.map((s) => r.intersect(s)));
        } else if (course.corners.length + cornerNum >= 5) {
          const corners = [];
          for (let cornerIdx = course.corners.length + cornerNum - 5; cornerIdx >= 0; cornerIdx -= 4) {
            const corner = course.corners[cornerIdx];
            corners.push(new Region(corner.start, corner.start + corner.length));
          }
          corners.reverse();
          return regions.rmap((r) => corners.map((c) => r.intersect(c)));
        } else {
          return new RegionList();
        }
      },
      filterNeq(regions, cornerNum, course, _, extra) {
        strict(cornerNum == 0, "only supports corner!=0");
        const corners = course.corners.map(
          (c) => new Region(c.start, c.start + c.length)
        );
        return regions.rmap((r) => corners.map((c) => r.intersect(c)));
      }
    }),
    corner_count: valueFilter(
      (course, _, extra) => course.corners.length
    ),
    // FIXME this shouldn't actually be random, since in cases like corner_random==1@corner_random==2 it should sample
    // only from the first corner and not from the combined regions, so it needs its own sample policy
    // actually, that's slightly annoying to handle since corners come in back-to-back pairs, so their regions will
    // get merged by the union operation.
    // the real way to fix this is to finally allow placing multiple triggers, then each branch of an @ can simply
    // place its own trigger and the problem goes away.
    corner_random: random({
      filterEq(regions, cornerNum, course, _, extra) {
        strict(
          CourseHelpers.isSortedByStart(course.corners),
          "course corners must be sorted by start"
        );
        if ([
          "200331",
          "200332",
          "200333",
          "200341",
          "200342",
          "200343",
          "200351",
          "200352",
          "200353",
          "200971",
          "200972",
          "201041",
          "201042",
          "201111",
          "201112",
          "201181",
          "201182",
          "201251",
          "201252",
          "201321",
          "201322",
          "201391",
          "201392",
          "201461",
          "201462"
        ].indexOf(extra.skillId) > -1) {
          if (cornerNum == 1) {
            const corner = course.corners[Math.max(course.corners.length - 4, 0)];
            const cornerBounds = new Region(
              corner.start,
              corner.start + corner.length
            );
            return regions.rmap((r) => r.intersect(cornerBounds));
          } else {
            return new RegionList();
          }
        }
        if (course.corners.length + cornerNum >= 5) {
          const corner = course.corners[course.corners.length + cornerNum - 5];
          const cornerBounds = new Region(
            corner.start,
            corner.start + corner.length
          );
          return regions.rmap((r) => r.intersect(cornerBounds));
        } else {
          return new RegionList();
        }
      }
    }),
    course_distance: valueFilter(
      (course, _, extra) => course.distance
    ),
    distance_diff_rate: noopImmediate,
    distance_diff_top: noopImmediate,
    distance_diff_top_float: noopImmediate,
    distance_rate: immediate({
      filterLte(regions, rate, course, _, extra) {
        const bounds = new Region(0, course.distance * rate / 100);
        return regions.rmap((r) => r.intersect(bounds));
      },
      filterGte(regions, rate, course, _, extra) {
        const bounds = new Region(
          course.distance * rate / 100,
          course.distance
        );
        return regions.rmap((r) => r.intersect(bounds));
      }
    }),
    distance_rate_after_random: random({
      filterEq(regions, rate, course, _, extra) {
        const bounds = new Region(
          course.distance * rate / 100,
          course.distance
        );
        return regions.rmap((r) => r.intersect(bounds));
      }
    }),
    distance_type: immediate({
      filterEq(regions, distanceType, course, _, extra) {
        CourseHelpers.assertIsDistanceType(distanceType);
        if (course.distanceType == distanceType) {
          return regions;
        } else {
          return new RegionList();
        }
      },
      filterNeq(regions, distanceType, course, _, extra) {
        CourseHelpers.assertIsDistanceType(distanceType);
        if (course.distanceType != distanceType) {
          return regions;
        } else {
          return new RegionList();
        }
      }
    }),
    down_slope_random: random({
      filterEq(regions, one, course, _, extra) {
        strict(one == 1, "must be down_slope_random==1");
        const slopes = course.slopes.filter((s) => s.slope < 0).map((s) => new Region(s.start, s.start + s.length));
        return regions.rmap((r) => slopes.map((s) => r.intersect(s)));
      }
    }),
    grade: valueFilter(
      (_0, _1, extra) => extra.grade
    ),
    ground_condition: valueFilter(
      (_0, _1, extra) => extra.groundCondition
    ),
    ground_type: valueFilter(
      (course, _, extra) => course.surface
    ),
    hp_per: immediate({
      filterLte(regions, hpPer, _0, _1, extra) {
        hpPer /= 100;
        return [regions, (s) => s.hp.hpRatioRemaining() <= hpPer];
      },
      filterGte(regions, hpPer, _0, _1, extra) {
        hpPer /= 100;
        return [regions, (s) => s.hp.hpRatioRemaining() >= hpPer];
      }
    }),
    infront_near_lane_time: noopErlangRandom(3, 2),
    is_activate_any_skill: immediate({
      filterEq(regions, one, _0, _1, extra) {
        strict(one == 1, "must be is_activate_any_skill==1");
        return [regions, (s) => s.activateCountLastFrame > 0];
      }
    }),
    is_activate_other_skill_detail: immediate({
      filterEq(regions, one, _0, _1, extra) {
        strict(one == 1, "must be is_activate_other_skill_detail==1");
        return [regions, (s) => s.usedSkills.has(extra.skillId)];
      }
    }),
    is_basis_distance: immediate({
      filterEq(regions, flag, course, _, extra) {
        strict(
          flag == 0 || flag == 1,
          "must be is_basis_distance==0 or is_basis_distance==1"
        );
        return Math.min(course.distance % 400, 1) != flag ? regions : new RegionList();
      }
    }),
    is_badstart: immediate({
      filterEq(regions, flag, _0, _1, extra) {
        strict(
          flag == 0 || flag == 1,
          "must be is_badstart==0 or is_badstart==1"
        );
        const f = flag ? (s) => s.startDelay > 0.08 : (s) => s.startDelay <= 0.08;
        return [regions, f];
      }
    }),
    is_behind_in: noopImmediate,
    is_dirtgrade: immediate({
      filterEq(regions, flag, course, _, extra) {
        strict(flag == 1, "must be is_dirtgrade==1");
        return [10101, 10103, 10104, 10105].indexOf(course.raceTrackId) > -1 ? regions : new RegionList();
      },
      filterNeq(regions, flag, course, _, extra) {
        strict(flag == 1, "must be is_dirtgrade!=1");
        return [10101, 10103, 10104, 10105].indexOf(course.raceTrackId) == -1 ? regions : new RegionList();
      }
    }),
    is_exist_skill_id: noopImmediate,
    is_finalcorner: immediate({
      filterEq(regions, flag, course, _, extra) {
        strict(
          flag == 0 || flag == 1,
          "must be is_finalcorner==0 or is_finalcorner==1"
        );
        strict(
          CourseHelpers.isSortedByStart(course.corners),
          "course corners must be sorted by start"
        );
        if (course.corners.length == 0) {
          return new RegionList();
        }
        const finalCornerStart = course.corners[course.corners.length - 1].start;
        const bounds = flag ? new Region(finalCornerStart, course.distance) : new Region(0, finalCornerStart);
        return regions.rmap((r) => r.intersect(bounds));
      }
    }),
    is_finalcorner_laterhalf: immediate({
      filterEq(regions, one, course, _, extra) {
        strict(one == 1, "must be is_finalcorner_laterhalf==1");
        strict(
          CourseHelpers.isSortedByStart(course.corners),
          "course corners must be sorted by start"
        );
        if (course.corners.length == 0) {
          return new RegionList();
        }
        const fc = course.corners[course.corners.length - 1];
        const bounds = new Region(
          (fc.start + fc.start + fc.length) / 2,
          fc.start + fc.length
        );
        return regions.rmap((r) => r.intersect(bounds));
      }
    }),
    is_finalcorner_random: random({
      filterEq(regions, one, course, _, extra) {
        strict(one == 1, "must be is_finalcorner_random==1");
        strict(
          CourseHelpers.isSortedByStart(course.corners),
          "course corners must be sorted by start"
        );
        if (course.corners.length == 0) {
          return new RegionList();
        }
        const fc = course.corners[course.corners.length - 1];
        const bounds = new Region(fc.start, fc.start + fc.length);
        return regions.rmap((r) => r.intersect(bounds));
      }
    }),
    is_hp_empty_onetime: immediate({
      filterEq(regions, one, course, _, extra) {
        strict(one == 1, "must be is_hp_empty_onetime==1");
        return [regions, (s) => !s.hp.hasRemainingHp()];
      }
    }),
    is_lastspurt: immediate({
      filterEq(regions, one, course, _, extra) {
        strict(one == 1, "must be is_lastspurt==1");
        const bounds = new Region(
          CourseHelpers.phaseStart(course.distance, 2),
          course.distance
        );
        return [
          regions.rmap((r) => r.intersect(bounds)),
          (s) => s.isLastSpurt
        ];
      }
    }),
    is_last_straight: immediate({
      filterEq(regions, one, course, _, extra) {
        strict(one == 1, "must be is_last_straight_onetime==1");
        strict(
          CourseHelpers.isSortedByStart(course.straights),
          "course straights must be sorted by start"
        );
        const lastStraight = course.straights[course.straights.length - 1];
        return regions.rmap((r) => r.intersect(lastStraight));
      }
    }),
    is_last_straight_onetime: immediate({
      filterEq(regions, one, course, _, extra) {
        strict(one == 1, "must be is_last_straight_onetime==1");
        strict(
          CourseHelpers.isSortedByStart(course.straights),
          "course straights must be sorted by start"
        );
        const lastStraightStart = course.straights[course.straights.length - 1].start;
        const trigger = new Region(lastStraightStart, lastStraightStart + 10);
        return regions.rmap((r) => r.intersect(trigger));
      }
    }),
    is_move_lane: noopErlangRandom(5, 1),
    is_overtake: noopErlangRandom(1, 2),
    is_surrounded: noopErlangRandom(3, 2),
    is_temptation: immediate({
      filterEq(regions, b, _0, _1, extra) {
        return [regions, (s) => +s.isKakari == b];
      }
    }),
    is_used_skill_id: immediate({
      filterEq(regions, skillId, _0, _1, extra) {
        return [regions, (s) => s.usedSkills.has("" + skillId)];
      }
    }),
    lane_type: noopImmediate,
    lastspurt: immediate({
      filterEq(regions, case_, course, _, extra) {
        let f;
        switch (case_) {
          case 1:
            f = (s) => s.isLastSpurt && s.lastSpurtTransition != -1;
            break;
          case 2:
            f = (s) => s.isLastSpurt && s.lastSpurtTransition == -1;
            break;
          case 3:
            f = (s) => !s.isLastSpurt;
            break;
          default:
            strict(1 <= case_ && case_ <= 3, "lastspurt case must be 1-3");
        }
        const bounds = new Region(
          CourseHelpers.phaseStart(course.distance, 2),
          course.distance
        );
        return [regions.rmap((r) => r.intersect(bounds)), f];
      }
    }),
    motivation: valueFilter(
      (_0, _1, extra) => extra.mood + 3
    ),
    // go from -2 to 2 to 1-5 scale
    near_count: noopErlangRandom(3, 2),
    order: orderFilter((pos, _) => pos),
    order_rate: orderFilter(
      (rate, numUmas) => Math.round(numUmas * (rate / 100))
    ),
    order_rate_in20_continue: orderInFilter(0.2),
    order_rate_in40_continue: orderInFilter(0.4),
    order_rate_in80_continue: orderInFilter(0.8),
    order_rate_out20_continue: orderOutFilter(0.2),
    order_rate_out40_continue: orderOutFilter(0.4),
    order_rate_out50_continue: orderOutFilter(0.5),
    order_rate_out70_continue: orderOutFilter(0.7),
    overtake_target_no_order_up_time: noopErlangRandom(3, 2),
    overtake_target_time: noopErlangRandom(3, 2),
    phase: {
      samplePolicy: ImmediatePolicy,
      filterEq(regions, phase, course, _, extra) {
        CourseHelpers.assertIsPhase(phase);
        const fudge = [
          "100591",
          "900591",
          "110261",
          "910261",
          "110191",
          "910191",
          "120451",
          "920451",
          "101502121"
        ].indexOf(extra.skillId) > -1 ? 10 : 0;
        const bounds = new Region(
          CourseHelpers.phaseStart(course.distance, phase),
          CourseHelpers.phaseEnd(course.distance, phase) + fudge
        );
        return regions.rmap((r) => r.intersect(bounds));
      },
      filterNeq: notSupported,
      filterLt(regions, phase, course, _, extra) {
        CourseHelpers.assertIsPhase(phase);
        strict(phase > 0, "phase == 0");
        const bounds = new Region(
          0,
          CourseHelpers.phaseStart(course.distance, phase)
        );
        return regions.rmap((r) => r.intersect(bounds));
      },
      filterLte(regions, phase, course, _, extra) {
        CourseHelpers.assertIsPhase(phase);
        const bounds = new Region(
          0,
          CourseHelpers.phaseEnd(course.distance, phase)
        );
        return regions.rmap((r) => r.intersect(bounds));
      },
      filterGt(regions, phase, course, _, extra) {
        CourseHelpers.assertIsPhase(phase);
        strict(phase < 3, "phase > 2");
        const bounds = new Region(
          CourseHelpers.phaseStart(course.distance, phase + 1),
          course.distance
        );
        return regions.rmap((r) => r.intersect(bounds));
      },
      filterGte(regions, phase, course, _, extra) {
        CourseHelpers.assertIsPhase(phase);
        const bounds = new Region(
          CourseHelpers.phaseStart(course.distance, phase),
          course.distance
        );
        return regions.rmap((r) => r.intersect(bounds));
      }
    },
    phase_corner_random: random({
      filterEq(regions, phase, course, _, extra) {
        CourseHelpers.assertIsPhase(phase);
        const phaseStart = CourseHelpers.phaseStart(course.distance, phase);
        const phaseEnd = CourseHelpers.phaseEnd(course.distance, phase);
        const corners = course.corners.filter(
          (c) => c.start >= phaseStart && c.start < phaseEnd || c.start + c.length >= phaseStart && c.start + c.length < phaseEnd
        ).map(
          (c) => new Region(
            Math.max(c.start, phaseStart),
            Math.min(c.start + c.length, phaseEnd)
          )
        );
        return regions.rmap((r) => corners.map((c) => r.intersect(c)));
      }
    }),
    phase_firsthalf: immediate({
      filterEq(regions, phase, course, _, extra) {
        CourseHelpers.assertIsPhase(phase);
        const start = CourseHelpers.phaseStart(course.distance, phase);
        const end = CourseHelpers.phaseEnd(course.distance, phase);
        const bounds = new Region(start, start + (end - start) / 2);
        return regions.rmap((r) => r.intersect(bounds));
      }
    }),
    phase_firsthalf_random: random({
      filterEq(regions, phase, course, _, extra) {
        CourseHelpers.assertIsPhase(phase);
        const start = CourseHelpers.phaseStart(course.distance, phase);
        const end = CourseHelpers.phaseEnd(course.distance, phase);
        const bounds = new Region(start, start + (end - start) / 2);
        return regions.rmap((r) => r.intersect(bounds));
      }
    }),
    phase_firstquarter: immediate({
      filterEq(regions, phase, course, _, extra) {
        CourseHelpers.assertIsPhase(phase);
        const start = CourseHelpers.phaseStart(course.distance, phase);
        const end = CourseHelpers.phaseEnd(course.distance, phase);
        const bounds = new Region(start, start + (end - start) / 4);
        return regions.rmap((r) => r.intersect(bounds));
      }
    }),
    phase_firstquarter_random: random({
      filterEq(regions, phase, course, _, extra) {
        CourseHelpers.assertIsPhase(phase);
        const start = CourseHelpers.phaseStart(course.distance, phase);
        const end = CourseHelpers.phaseEnd(course.distance, phase);
        const bounds = new Region(start, start + (end - start) / 4);
        return regions.rmap((r) => r.intersect(bounds));
      }
    }),
    phase_laterhalf_random: random({
      filterEq(regions, phase, course, _, extra) {
        CourseHelpers.assertIsPhase(phase);
        const start = CourseHelpers.phaseStart(course.distance, phase);
        const end = CourseHelpers.phaseEnd(course.distance, phase);
        const bounds = new Region((start + end) / 2, end);
        return regions.rmap((r) => r.intersect(bounds));
      }
    }),
    phase_random: random({
      filterEq(regions, phase, course, _, extra) {
        CourseHelpers.assertIsPhase(phase);
        const bounds = new Region(
          CourseHelpers.phaseStart(course.distance, phase),
          CourseHelpers.phaseEnd(course.distance, phase)
        );
        return regions.rmap((r) => r.intersect(bounds));
      }
    }),
    phase_straight_random: {
      samplePolicy: StraightRandomPolicy,
      filterEq(regions, phase, course, _, extra) {
        CourseHelpers.assertIsPhase(phase);
        const phaseBounds = new Region(
          CourseHelpers.phaseStart(course.distance, phase),
          CourseHelpers.phaseEnd(course.distance, phase)
        );
        return regions.rmap((r) => course.straights.map((s) => r.intersect(s))).rmap((r) => r.intersect(phaseBounds));
      },
      filterNeq: notSupported,
      filterLt: notSupported,
      filterLte: notSupported,
      filterGt: notSupported,
      filterGte: notSupported
    },
    popularity: valueFilter(
      (_0, _1, extra) => extra.popularity
    ),
    post_number: (function() {
      function gateBlock(s, numUmas) {
        const gateNumber = s.gateRoll % numUmas;
        if (gateNumber < 9) return gateNumber;
        else return 1 + (24 - gateNumber) % 8;
      }
      return immediate({
        filterEq(regions, post, _0, _1, extra) {
          return [
            regions,
            (s) => gateBlock(s, extra.numUmas || 9) == post
          ];
        },
        filterLte(regions, post, _0, _1, extra) {
          return [
            regions,
            (s) => gateBlock(s, extra.numUmas || 9) <= post
          ];
        },
        filterGte(regions, post, _0, _1, extra) {
          return [
            regions,
            (s) => gateBlock(s, extra.numUmas || 9) >= post
          ];
        }
      });
    })(),
    random_lot: immediate({
      filterEq(regions, lot, _0, _1, extra) {
        return [regions, (s) => s.randomLot < lot];
      }
    }),
    remain_distance: immediate({
      filterEq(regions, remain, course, _, extra) {
        const bounds = new Region(
          course.distance - remain,
          course.distance - remain + 1
        );
        return regions.rmap((r) => r.intersect(bounds));
      },
      filterLte(regions, remain, course, _, extra) {
        const bounds = new Region(course.distance - remain, course.distance);
        return regions.rmap((r) => r.intersect(bounds));
      },
      filterGte(regions, remain, course, _, extra) {
        const bounds = new Region(0, course.distance - remain);
        return regions.rmap((r) => r.intersect(bounds));
      }
    }),
    rotation: valueFilter(
      (course, _, extra) => course.turn
    ),
    running_style: immediate({
      filterEq(regions, strategy, _, horse, extra) {
        StrategyHelpers.assertIsStrategy(strategy);
        if (StrategyHelpers.strategyMatches(horse.strategy, strategy)) {
          return regions;
        } else {
          return new RegionList();
        }
      }
    }),
    running_style_count_same: noopImmediate,
    running_style_count_same_rate: noopImmediate,
    // these are used exclusively on debuffs, in which case they only get added to /us/ from the "other" perspective, in which case
    // we actually want them to active if /our/ strategy matches the condition
    // NB. this seems kind of questionable in general. perhaps a perspective member should be added to RaceParameters.
    // also, abusing valueFilter like this only works because these conditions are used like running_style_count_nige_otherself>=1
    running_style_count_nige_otherself: valueFilter(
      (_, horse, extra) => +StrategyHelpers.strategyMatches(horse.strategy, 1 /* Nige */)
    ),
    running_style_count_senko_otherself: valueFilter(
      (_, horse, extra) => +StrategyHelpers.strategyMatches(horse.strategy, 2 /* Senkou */)
    ),
    running_style_count_sashi_otherself: valueFilter(
      (_, horse, extra) => +StrategyHelpers.strategyMatches(horse.strategy, 3 /* Sasi */)
    ),
    running_style_count_oikomi_otherself: valueFilter(
      (_, horse, extra) => +StrategyHelpers.strategyMatches(horse.strategy, 4 /* Oikomi */)
    ),
    running_style_equal_popularity_one: noopImmediate,
    // TODO because we actually implement kakari now these should no longer be sectionRandom. unfortunately, it's not really clear what
    // a good way to implement these would be; tentatively considering some kind of publish/subscribe mechanism among `RaceSolver`s to
    // allow them to communicate.
    // this also applies to the temptation_count_behind/temptation_count_infront ones
    // also TODO: implement the _opponent ones
    running_style_temptation_count_nige: noopSectionRandom(2, 9),
    running_style_temptation_count_senko: noopSectionRandom(2, 9),
    running_style_temptation_count_sashi: noopSectionRandom(2, 9),
    running_style_temptation_count_oikomi: noopSectionRandom(2, 9),
    same_skill_horse_count: noopImmediate,
    season: valueFilter(
      (_0, _1, extra) => extra.season
    ),
    slope: immediate({
      filterEq(regions, slopeType, course, _, extra) {
        strict(slopeType == 0 || slopeType == 1 || slopeType == 2, "slopeType");
        strict(
          CourseHelpers.isSortedByStart(course.slopes),
          "course slopes must be sorted by slope start"
        );
        let lastEnd = 0;
        const slopes = course.slopes.filter(
          (s) => slopeType != 2 && s.slope > 0 || slopeType != 1 && s.slope < 0
        );
        const slopeR = slopeType == 0 ? slopes.map((s) => {
          const r = new Region(lastEnd, s.start);
          lastEnd = s.start + s.length;
          return r;
        }) : slopes.map((s) => new Region(s.start, s.start + s.length));
        if (slopeType == 0 && lastEnd != course.distance) {
          slopeR.push(new Region(lastEnd, course.distance));
        }
        return regions.rmap((r) => slopeR.map((s) => r.intersect(s)));
      }
    }),
    straight_front_type: immediate({
      filterEq(regions, frontType, course, _, extra) {
        strict(frontType == 1 || frontType == 2, "frontType");
        const straights = course.straights.filter(
          (s) => s.frontType == frontType
        );
        return regions.rmap((r) => straights.map((s) => r.intersect(s)));
      }
    }),
    straight_random: {
      samplePolicy: StraightRandomPolicy,
      filterEq(regions, one, course, _, extra) {
        strict(one == 1, "must be straight_random==1");
        return regions.rmap((r) => course.straights.map((s) => r.intersect(s)));
      },
      filterNeq: notSupported,
      filterLt: notSupported,
      filterLte: notSupported,
      filterGt: notSupported,
      filterGte: notSupported
    },
    temptation_count: immediate({
      filterEq(regions, n, course, _, extra) {
        return [regions, (s) => s.temptationCount == n];
      }
    }),
    // see TODO for running_style_temptation_count_* above
    // these also have _opponent variants
    temptation_count_behind: noopSectionRandom(2, 9),
    temptation_count_infront: noopSectionRandom(2, 9),
    time: valueFilter(
      (_0, _1, extra) => extra.time
    ),
    track_id: valueFilter(
      (course, _, extra) => course.raceTrackId
    ),
    up_slope_random: random({
      filterEq(regions, one, course, _, extra) {
        strict(one == 1, "must be up_slope_random==1");
        const slopes = course.slopes.filter((s) => s.slope > 0).map((s) => new Region(s.start, s.start + s.length));
        return regions.rmap((r) => slopes.map((s) => r.intersect(s)));
      }
    }),
    visiblehorse: noopImmediate,
    weather: valueFilter(
      (_0, _1, extra) => extra.weather
    )
  });

  // vendor/ConditionParser.ts
  var ParseError = class extends Error {
    constructor(msg) {
      super(msg);
    }
  };
  function isId(c) {
    return "a".charCodeAt(0) <= c && c <= "z".charCodeAt(0) || "0".charCodeAt(0) <= c && c <= "9".charCodeAt(0) || c == "_".charCodeAt(0);
  }
  var IntValue = class {
    constructor(value) {
      this.lbp = 0;
      this.value = value;
    }
    led(state, left) {
      throw new ParseError("unexpected integer literal");
    }
    nud(state) {
      return { type: 0 /* Int */, value: this.value };
    }
  };
  function getParser(conditions = Conditions, operators = {
    and: AndOperator,
    // this is really stupid
    or: OrOperator,
    eq: EqOperator,
    neq: NeqOperator,
    lt: LtOperator,
    lte: LteOperator,
    gt: GtOperator,
    gte: GteOperator
  }) {
    const Eof = Object.freeze({
      lbp: 0,
      led: (state, left) => {
        throw new ParseError("unexpected eof");
      },
      nud: (state) => {
        throw new ParseError("unexpected eof");
      }
    });
    class Identifier {
      constructor(value) {
        this.lbp = 0;
        this.value = value;
      }
      led(state, left) {
        throw new ParseError("unexpected identifier");
      }
      nud(state) {
        return { type: 1 /* Cond */, cond: conditions[this.value] };
      }
    }
    class CmpOp {
      constructor(lbp, opclass) {
        this.lbp = lbp;
        this.opclass = opclass;
      }
      led(state, left) {
        if (left.type != 1 /* Cond */) throw new ParseError("expected condition on left hand side of comparison");
        const right = expression(state, this.lbp);
        if (right.type != 0 /* Int */) throw new ParseError("expected number on right hand side of comparison");
        return { type: 2 /* Op */, op: new this.opclass(left.cond, right.value) };
      }
      nud(state) {
        throw new ParseError("expected expression");
      }
    }
    class LogicalOp {
      constructor(lbp, opclass) {
        this.lbp = lbp;
        this.opclass = opclass;
      }
      led(state, left) {
        if (left.type != 2 /* Op */) throw new ParseError("expected comparison on left hand side of operator");
        const right = expression(state, this.lbp);
        if (right.type != 2 /* Op */) throw new ParseError("expected comparison on right hand side of operator");
        return { type: 2 /* Op */, op: new this.opclass(left.op, right.op) };
      }
      nud(state) {
        throw new ParseError("expected expression");
      }
    }
    const OperatorEq = Object.freeze(new CmpOp(30, operators.eq));
    const OperatorNeq = Object.freeze(new CmpOp(30, operators.neq));
    const OperatorLt = Object.freeze(new CmpOp(30, operators.lt));
    const OperatorLte = Object.freeze(new CmpOp(30, operators.lte));
    const OperatorGt = Object.freeze(new CmpOp(30, operators.gt));
    const OperatorGte = Object.freeze(new CmpOp(30, operators.gte));
    const OperatorAnd = Object.freeze(new LogicalOp(20, operators.and));
    const OperatorOr = Object.freeze(new LogicalOp(10, operators.or));
    function* tokenize(s) {
      var i = 0;
      while (i < s.length) {
        var c = s.charCodeAt(i);
        if ("0".charCodeAt(0) <= c && c <= "9".charCodeAt(0)) {
          var n = 0;
          while ("0".charCodeAt(0) <= c && c <= "9".charCodeAt(0)) {
            n *= 10;
            n += c - "0".charCodeAt(0);
            c = s.charCodeAt(++i);
          }
          yield new IntValue(n);
        } else if (isId(c)) {
          var idstart = i;
          while (isId(c)) {
            c = s.charCodeAt(++i);
          }
          yield new Identifier(s.slice(idstart, i));
        } else switch (s[i]) {
          case "=":
            if (s[++i] != "=") throw new ParseError("expected =");
            ++i;
            yield OperatorEq;
            break;
          case "!":
            if (s[++i] != "=") throw new ParseError("expected =");
            ++i;
            yield OperatorNeq;
            break;
          case "<":
            if (s[++i] == "=") {
              ++i;
              yield OperatorLte;
            } else {
              yield OperatorLt;
            }
            break;
          case ">":
            if (s[++i] == "=") {
              ++i;
              yield OperatorGte;
            } else {
              yield OperatorGt;
            }
            break;
          case "@":
            yield OperatorOr;
            ++i;
            break;
          case "&":
            yield OperatorAnd;
            ++i;
            break;
          default:
            throw new ParseError("invalid character");
        }
      }
      return Eof;
    }
    function parseAny(tokens) {
      const state = { current: Eof, next: tokens.next().value, tokens };
      return expression(state, 0);
    }
    function parse(tokens) {
      const node = parseAny(tokens);
      if (node.type != 2 /* Op */) {
        throw new ParseError("expected comparison or operator");
      }
      return node.op;
    }
    function expression(state, rbp) {
      state.current = state.next;
      state.next = state.tokens.next().value;
      var left = state.current.nud(state);
      while (rbp < state.next.lbp) {
        state.current = state.next;
        state.next = state.tokens.next().value;
        left = state.current.led(state, left);
      }
      return left;
    }
    return { tokenize, parse, parseAny };
  }

  // vendor/HpPolicy.ts
  var NoopHpPolicy = {
    init(_) {
    },
    tick(_0, _1) {
    },
    hasRemainingHp() {
      return true;
    },
    hpRatioRemaining() {
      return 1;
    },
    recover(_) {
    },
    getLastSpurtPair(_0, maxSpeed, _1) {
      return [-1, maxSpeed];
    }
  };
  var HpStrategyCoefficient = Object.freeze([0, 0.95, 0.89, 1, 0.995, 0.86]);
  var HpConsumptionGroundModifier = Object.freeze([
    [],
    [0, 1, 1, 1.02, 1.02],
    [0, 1, 1, 1.01, 1.02]
  ].map((o) => Object.freeze(o)));
  var GameHpPolicy = class {
    constructor(course, ground, rng) {
      this.distance = course.distance;
      this.baseSpeed = 20 - (course.distance - 2e3) / 1e3;
      this.groundModifier = HpConsumptionGroundModifier[course.surface][ground];
      this.rng = rng;
      this.maxHp = 1;
      this.hp = 1;
    }
    init(horse) {
      this.maxHp = 0.8 * HpStrategyCoefficient[horse.strategy] * horse.stamina + this.distance;
      this.hp = this.maxHp;
      this.gutsModifier = 1 + 200 / Math.sqrt(600 * horse.guts);
      this.subparAcceptChance = Math.round((15 + 0.05 * horse.wisdom) * 1e3);
    }
    getStatusModifier(state) {
      let modifier = 1;
      if (state.isPaceDown) {
        modifier *= 0.6;
      }
      return modifier;
    }
    hpPerSecond(state, velocity) {
      const gutsModifier = state.phase >= 2 ? this.gutsModifier : 1;
      return 20 * Math.pow(velocity - this.baseSpeed + 12, 2) / 144 * this.getStatusModifier(state) * this.groundModifier * gutsModifier;
    }
    tick(state, dt) {
      this.hp -= this.hpPerSecond(state, state.currentSpeed) * dt;
    }
    hasRemainingHp() {
      return this.hp > 0;
    }
    hpRatioRemaining() {
      return Math.max(0, this.hp / this.maxHp);
    }
    recover(modifier) {
      this.hp = Math.min(this.maxHp, this.hp + this.maxHp * modifier);
    }
    getLastSpurtPair(state, maxSpeed, baseTargetSpeed2) {
      const maxDist = this.distance - CourseHelpers.phaseStart(this.distance, 2);
      const s = (maxDist - 60) / maxSpeed;
      const lastleg = { phase: 2, isPaceDown: false };
      if (this.hp >= this.hpPerSecond(lastleg, maxSpeed) * s) {
        return [-1, maxSpeed];
      }
      const candidates = [];
      const remainDistance = this.distance - 60 - state.pos;
      const statusModifier = this.getStatusModifier(lastleg);
      for (let speed = maxSpeed - 0.1; speed >= baseTargetSpeed2; speed -= 0.1) {
        const spurtDuration = Math.min(
          remainDistance / speed,
          Math.max(
            0,
            (baseTargetSpeed2 * this.hp - this.hpPerSecond(lastleg, baseTargetSpeed2) * remainDistance) / (baseTargetSpeed2 * this.hpPerSecond(lastleg, speed) - this.hpPerSecond(lastleg, baseTargetSpeed2) * speed)
          )
        );
        const spurtDistance = spurtDuration * speed;
        candidates.push([this.distance - spurtDistance, speed]);
      }
      candidates.sort((a, b) => (a[0] - state.pos) / baseTargetSpeed2 + (this.distance - a[0]) / a[1] - ((b[0] - state.pos) / baseTargetSpeed2 + (this.distance - b[0]) / b[1]));
      for (let i = 0; i < candidates.length; ++i) {
        if (this.rng.uniform(1e5) <= this.subparAcceptChance) {
          return candidates[i];
        }
      }
      return candidates[candidates.length - 1];
    }
  };

  // vendor/data/skill_data.json
  var skill_data_default = {
    "1000011": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "",
          effects: [
            {
              modifier: 1e4,
              target: 1,
              type: 501
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "1000012": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "",
          effects: [
            {
              modifier: 1e4,
              target: 1,
              type: 502
            },
            {
              modifier: 1e4,
              target: 1,
              type: 503
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "1000013": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "",
          effects: [
            {
              modifier: 1e4,
              target: 1,
              type: 502
            },
            {
              modifier: 1e4,
              target: 1,
              type: 503
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "1000014": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "",
          effects: [
            {
              modifier: 1e4,
              target: 1,
              type: 502
            },
            {
              modifier: 1e4,
              target: 1,
              type: 503
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "1000015": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "",
          effects: [
            {
              modifier: 1e4,
              target: 1,
              type: 502
            },
            {
              modifier: 1e4,
              target: 1,
              type: 503
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "1000016": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "",
          effects: [
            {
              modifier: 1e4,
              target: 1,
              type: 502
            },
            {
              modifier: 1e4,
              target: 1,
              type: 503
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "100011": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "phase>=2&order>=1&order_rate<=50&change_order_onetime<0",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 22
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100021": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "distance_rate>=50&order==1&bashin_diff_behind>=1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100031": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "is_last_straight==1",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: "phase>=2&order<=3&bashin_diff_infront<=1&is_overtake==1"
        }
      ],
      rarity: 5
    },
    "100041": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "is_finalcorner==1&order<=5&order_rate<=50",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100051": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "remain_distance<=300",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: "phase>=2&order_rate<=40&behind_near_lane_time_set1>=1"
        }
      ],
      rarity: 5
    },
    "100061": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "order>=2&order<=5&order_rate<=50&remain_distance<=201&remain_distance>=199",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100071": {
      alternatives: [
        {
          baseDuration: 6e4,
          condition: "distance_rate>=50&distance_rate<=60&order_rate>50",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 4
    },
    "100081": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "order>=3&order_rate<=50&remain_distance<=200&bashin_diff_infront<=1@order>=3&order_rate<=50&remain_distance<=200&bashin_diff_behind<=1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 4
    },
    "100091": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "distance_rate>=50&order==1&bashin_diff_behind<=1@distance_rate>=50&order==2&is_overtake==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            },
            {
              modifier: 3e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 4
    },
    "100101": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "is_finalcorner_laterhalf==1&corner!=0&order>=3&order_rate<=40",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100101111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==2&phase_random==1",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100101211": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "is_lastspurt==1&phase_firsthalf_random==3",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100102111": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "running_style==3&phase_random==1&order_rate>=40",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100102211": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "phase==1&change_order_onetime<0",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100103111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==4&phase==2&change_order_onetime<0",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            },
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100103211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==4&is_finalcorner_random==1",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100111": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "is_last_straight==1&change_order_onetime<0&order>=3",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 4
    },
    "100121": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "is_last_straight==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: "is_finalcorner==1&is_behind_in==1&change_order_onetime<0&order_rate>=40"
        }
      ],
      rarity: 5
    },
    "100131": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "is_finalcorner==1&corner!=0&distance_diff_rate<=30&distance_type==4&lastspurt==2",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 5e4,
          condition: "is_finalcorner==1&corner!=0&distance_diff_rate<=30",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100141": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "is_last_straight==1&hp_per>=30&order<=2",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            },
            {
              modifier: 3e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 4
    },
    "100151": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "is_finalcorner==1&bashin_diff_behind<=1&order<=4@is_finalcorner==1&bashin_diff_infront<=1&order<=4",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100161": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "is_finalcorner==1&order>=2&order_rate<=75&is_behind_in==1&change_order_onetime<0",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: "phase==1&blocked_side_continuetime>=2"
        },
        {
          baseDuration: 5e4,
          condition: "is_finalcorner==1&order>=2&order_rate<=75&is_behind_in==1&change_order_onetime<0",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100171": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "is_last_straight==1&change_order_up_end_after>=3",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100181": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "is_finalcorner==1&corner!=0&order>=3&change_order_onetime<0",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 4
    },
    "100191": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "change_order_up_end_after>=2",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 350,
              target: 1,
              type: 28
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100201": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "phase>=2&corner!=0&order==1",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100201111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "always==1",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 10
            },
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100201211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==1&is_finalcorner_random==1&order==1",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            },
            {
              modifier: 1500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100202111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==1&phase_random==1&order_rate<=50",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100202211": {
      alternatives: [
        {
          baseDuration: 15e3,
          condition: "distance_type==3&phase==0",
          effects: [
            {
              modifier: 5e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100211": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "distance_rate>=50&corner==0&order_rate>=70&order_rate<=75&is_overtake==1@distance_rate>=50&corner==0&order_rate<=30&order_rate>=20",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100221": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "distance_rate>=50&order>=2&order_rate<=40&blocked_side_continuetime>=2",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100231": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "phase>=2&is_finalcorner==1&order<=4&temptation_count==0",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 5e4,
          condition: "phase>=2&is_finalcorner==1&order<=4",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100241": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "is_finalcorner==1&blocked_side_continuetime>=2&order<=3",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            },
            {
              modifier: 3e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 4
    },
    "100251": {
      alternatives: [
        {
          baseDuration: 6e4,
          condition: "distance_rate>=50&order_rate>=40&order_rate<=70",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            },
            {
              modifier: -500,
              target: 9,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100261": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "is_badstart==0&order<=3&is_last_straight==1&order_rate_in20_continue==1",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 5e4,
          condition: "is_badstart==0&order<=3&is_last_straight==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100271": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "phase>=2&corner!=0&order_rate>=65&order_rate<=70",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 4
    },
    "100281": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "distance_rate>=45&distance_rate<=60&order>=3&order_rate<=50&hp_per<=70",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            },
            {
              modifier: 3e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100291": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "distance_diff_top<=5&remain_distance<=300&order_rate<=40",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100301": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "is_last_straight==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: "phase>=2&order<=4&change_order_onetime<0"
        }
      ],
      rarity: 5
    },
    "100301111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==2&is_move_lane==1@running_style==2&is_move_lane==2",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            },
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100301211": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_type==3&phase_random==1",
          effects: [
            {
              modifier: 350,
              target: 1,
              type: 28
            },
            {
              modifier: 3e3,
              target: 1,
              type: 31
            },
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100302111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==2&phase_random==1&order_rate<=50",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100302211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==3&is_move_lane==1&accumulatetime>=10@distance_type==3&is_move_lane==2&accumulatetime>=10",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100303111": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "running_style==2&course_distance>=2400&course_distance<=2500&phase_firstquarter_random==2&order_rate<=50&base_stamina>=1000",
          effects: [
            {
              modifier: 5e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 18e3,
          condition: "running_style==2&course_distance<2400&phase_firsthalf_random==2&order_rate<=50@running_style==2&course_distance>2500&phase_firsthalf_random==2&order_rate<=50@running_style==2&course_distance>=2400&course_distance<=2500&phase_firsthalf_random==2&order_rate<=50&base_stamina<1000",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100303211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==2&order_rate<=50&phase_laterhalf_random==1",
          effects: [
            {
              modifier: 350,
              target: 1,
              type: 9
            },
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100311": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "remain_distance<=299&remain_distance>=295&order<=2&slope==0@remain_distance<=299&remain_distance>=295&order<=2&slope==2",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: "remain_distance<=305&remain_distance>=300&slope==1"
        },
        {
          baseDuration: 5e4,
          condition: "remain_distance<=299&remain_distance>=295&order<=2",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100321": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_rate>=50&corner!=0&order>=3&order_rate<=40",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 4
    },
    "100331": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "is_last_straight==1&distance_diff_top>=5&order_rate<80",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 5e4,
          condition: "is_last_straight==1&distance_diff_top>=5&order_rate>=80",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100341": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "compete_fight_count>0",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: "distance_rate>=50&order_rate_out40_continue==1"
        }
      ],
      rarity: 5
    },
    "100351": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "is_last_straight==1&order<=5",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: "is_finalcorner==1&blocked_side_continuetime>=2"
        }
      ],
      rarity: 4
    },
    "100361": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "is_last_straight==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 350,
              target: 1,
              type: 28
            }
          ],
          precondition: "is_finalcorner==1&order_rate>=40&order_rate<=75&lane_type==0"
        }
      ],
      rarity: 5
    },
    "100371": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "temptation_count==0&order>=3&is_last_straight==1&order_rate_in80_continue==1&order_rate_out40_continue==1",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 5e4,
          condition: "temptation_count==0&order>=3&is_last_straight==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100381": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "distance_rate>=50&distance_rate<=65&order>=2&order_rate<=40&change_order_onetime<0",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            },
            {
              modifier: 3e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100391": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "is_last_straight==1&blocked_side_continuetime>=2",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100401": {
      alternatives: [
        {
          baseDuration: 6e4,
          condition: "distance_rate>=50&order_rate>=40&order_rate<=70&is_overtake==1",
          effects: [
            {
              modifier: 3e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100401111": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==2&phase_random==1&order_rate<=50",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100401211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==2&distance_rate>=50&order==1",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100402111": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style==1&slope==1&accumulatetime>=10",
          effects: [
            {
              modifier: 750,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100402211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==2&phase_laterhalf_random==0&order_rate<=50",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100411": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "distance_rate>=50&order<=3&blocked_side_continuetime>=2",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 4
    },
    "100421": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "remain_distance<=201&remain_distance>=199&distance_diff_top<=5&order>=2",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 5e4,
          condition: "remain_distance<=201&remain_distance>=199&distance_diff_top<=10&order>=2",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100431": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "compete_fight_count>0&ground_type==2",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            },
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 5e4,
          condition: "compete_fight_count>0",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100441": {
      alternatives: [
        {
          baseDuration: 6e4,
          condition: "remain_distance<=300",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: "order_rate_out50_continue==1&temptation_count==0&is_finalcorner==1"
        }
      ],
      rarity: 5
    },
    "100451": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "phase_random==1&order>=2&order_rate<=40",
          effects: [
            {
              modifier: 750,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 4
    },
    "100461": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "phase==1&corner==0&order<=2&bashin_diff_behind<=1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            },
            {
              modifier: 3e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100471": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "phase>=2&remain_distance<=401&remain_distance>=399&order_rate<=40&grade==100&popularity<=3",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 5e4,
          condition: "phase>=2&remain_distance<=401&remain_distance>=399&order_rate<=40",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100481": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "is_last_straight==1&order_rate<=40&overtake_target_time>=1@is_last_straight==1&order_rate<=40&is_overtake==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100491": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "remain_distance<=400&order_rate>=30&order_rate<=50&popularity>=4",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: "is_finalcorner==1&is_overtake==1"
        },
        {
          baseDuration: 5e4,
          condition: "remain_distance<=400&order_rate>=30&order_rate<=50&popularity<4",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: "is_finalcorner==1&is_overtake==1"
        }
      ],
      rarity: 5
    },
    "100501": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "is_finalcorner==1&order_rate>=40&order_rate<=75&is_overtake==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100501111": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==2&is_overtake==1&accumulatetime>=5",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100501211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==2&phase_random==1&order_rate<=50",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100502111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "phase==1&order_rate<=50&temptation_opponent_count_behind>=1",
          effects: [
            {
              modifier: -300,
              target: 20,
              type: 9
            },
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100502121": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "is_finalcorner_random==1",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100502211": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "running_style==2&is_finalcorner_random==1&order_rate<=50",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100511": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "phase>=2&is_finalcorner_laterhalf==1&order>=3&order_rate<=40@phase>=2&is_finalcorner==1&corner==0&order>=3&order_rate<=40",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: "phase==1&blocked_side_continuetime>=2&corner!=0"
        }
      ],
      rarity: 5
    },
    "100521": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "is_finalcorner==1&corner!=0&order_rate>50&near_count>=1",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 4
    },
    "100531": {
      alternatives: [
        {
          baseDuration: 2e4,
          condition: "phase>=2&order_rate>=50&is_finalcorner==1&bashin_diff_infront<=1",
          effects: [
            {
              modifier: 1e3,
              target: 1,
              type: 31
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100541": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "remain_distance<=150&order_rate<=50",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: "order_rate>=45&distance_rate>=50&change_order_onetime<0"
        }
      ],
      rarity: 4
    },
    "100551": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "distance_rate<=50&distance_rate>=40&order_rate<=80&order_rate>=50&near_count>=1&visiblehorse>=4",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 5e4,
          condition: "distance_rate<=50&distance_rate>=40&order_rate<=80&order_rate>=50&near_count>=1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100561": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "phase>=2&order>=3&blocked_front==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 4
    },
    "100571": {
      alternatives: [
        {
          baseDuration: 6e4,
          condition: "distance_type==3&phase_laterhalf_random==1&order_rate>50@distance_type==4&phase_laterhalf_random==1&order_rate>50",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 6e4,
          condition: "distance_type==1&phase_laterhalf_random==1&order_rate>50@distance_type==2&phase_laterhalf_random==1&order_rate>50",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100581": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "phase>=2&change_order_onetime<0",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            },
            {
              modifier: 3e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100591": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "phase>=2&corner!=0&is_finalcorner==0&temptation_count==0&order_rate>=50&order_rate<=70@phase==1&corner!=0&is_finalcorner==1&temptation_count==0&order_rate>=50&order_rate<=70",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100601": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "phase>=2&order==3&bashin_diff_behind<=1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 4
    },
    "100601111": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style==2&phase_random==1",
          effects: [
            {
              modifier: 750,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100601121": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==2&phase_random==1",
          effects: [
            {
              modifier: 150,
              target: 1,
              type: 9
            },
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100601211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "all_corner_random==1",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            },
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100602111": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style==2&phase_random==1",
          effects: [
            {
              modifier: 750,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100602211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==4&is_finalcorner==1&corner!=0&lane_type==0",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100611": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "temptation_count==0&remain_distance<=201&remain_distance>=199&order>=4&order_rate<=70",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 4
    },
    "100621": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "distance_rate>=50&phase==1&order>=3&order_rate<=70",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 4
    },
    "100631": {
      alternatives: [
        {
          baseDuration: 6e4,
          condition: "is_lastspurt==1&phase==3&temptation_count==0",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 4
    },
    "100641": {
      alternatives: [
        {
          baseDuration: 6e4,
          condition: "distance_rate>=50&order_rate_in20_continue==1",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100651": {
      alternatives: [
        {
          baseDuration: 6e4,
          condition: "distance_type==1&phase_laterhalf_random==1&order_rate<=50@distance_type==2&phase_laterhalf_random==1&order_rate<=50",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 5e4,
          condition: "distance_type==3&phase_laterhalf_random==1&order_rate<=50@distance_type==4&phase_laterhalf_random==1&order_rate<=50",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100661": {
      alternatives: [
        {
          baseDuration: 13e4,
          condition: "distance_rate>=34&distance_rate<=36&order==1&bashin_diff_behind>=1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 5e6,
          condition: "phase==3&is_activate_other_skill_detail==1",
          effects: [
            {
              modifier: -500,
              target: 1,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 4
    },
    "100671": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "is_last_straight_onetime==1&order>=2&order<=5&distance_diff_top<=5",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 5e4,
          condition: "is_last_straight_onetime==1&order>=2&order<=5&distance_diff_top>5",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100681": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "phase==2&straight_front_type==2&order<=2",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            },
            {
              modifier: 3e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 5e4,
          condition: "distance_rate>=50&corner==3&order<=2",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100691": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "remain_distance<=300&order_rate<=40&bashin_diff_infront<=1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100701": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "remain_distance>=799&remain_distance<=801&order_rate>=30&order_rate<=60&course_distance==2400&popularity<=3",
          effects: [
            {
              modifier: 5e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100701-1": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "remain_distance>=799&remain_distance<=801&order_rate>=30&order_rate<=60",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100701111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==4&is_move_lane==1@running_style==4&is_move_lane==2",
          effects: [
            {
              modifier: 1e5,
              target: 1,
              type: 8
            },
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100701211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==4&slope==2&accumulatetime>=10",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100702111": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_type==4&is_finalcorner==1&corner!=0&lane_type==0",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100702211": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_type==3&phase_random==1&order_rate>=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100702221": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==4&phase_random==1&order_rate>=50",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100703111": {
      alternatives: [
        {
          baseDuration: 9e3,
          condition: "running_style==4&is_lastspurt==1&corner==0",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 3e4,
          condition: "is_activate_other_skill_detail==1&is_last_straight==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100703211": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "ground_condition==2@ground_condition==3@ground_condition==4",
          effects: [
            {
              modifier: 1e3,
              target: 1,
              type: 14
            },
            {
              modifier: 8e5,
              target: 1,
              type: 3
            },
            {
              modifier: 8e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "10071": {
      alternatives: [
        {
          baseDuration: 6e4,
          condition: "distance_rate>=50&distance_rate<=60&order_rate>50",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 3
    },
    "100711": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "is_last_straight==1&bashin_diff_behind<=1",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            },
            {
              modifier: -100,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100721": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "remain_distance<=300&order_rate<=40",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: "is_finalcorner==1&change_order_onetime<0"
        }
      ],
      rarity: 5
    },
    "100741": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "distance_rate>=50&order_rate>=40&order_rate<=80",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100761": {
      alternatives: [
        {
          baseDuration: 6e4,
          condition: "distance_type==4&distance_rate>=50&distance_rate<=51&order_rate>=30&order_rate<=80",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            },
            {
              modifier: 750,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 5e4,
          condition: "distance_rate>=50&distance_rate<=51&order_rate>=30&order_rate<=80",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100771": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "remain_distance<=401&remain_distance>=399&distance_diff_top_float<=25&distance_type==4",
          effects: [
            {
              modifier: 5500,
              target: 1,
              type: 27
            }
          ],
          precondition: "distance_rate>=60&phase==1&order>=2&order_rate<=40"
        },
        {
          baseDuration: 5e4,
          condition: "remain_distance<=401&remain_distance>=399",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: "distance_rate>=60&phase==1&order>=2&order_rate<=40"
        }
      ],
      rarity: 5
    },
    "100781": {
      alternatives: [
        {
          baseDuration: 8e4,
          condition: "is_finalcorner_laterhalf==1&distance_diff_rate<=50&order==2",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: "distance_rate>=50&order_rate_out20_continue==1"
        },
        {
          baseDuration: 8e4,
          condition: "is_finalcorner_laterhalf==1&distance_diff_rate<=50",
          effects: [
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: "distance_rate>=50&order_rate_out20_continue==1"
        }
      ],
      rarity: 5
    },
    "100801111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "phase==1&corner==0",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100801211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==2&phase_random==2&order_rate>50",
          effects: [
            {
              modifier: 5e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100802111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "infront_near_lane_time>=1&is_lastspurt==1&hp_per>=1",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            },
            {
              modifier: 250,
              target: 1,
              type: 28
            },
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100802211": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "running_style==3&is_last_straight==1&order>=2&distance_diff_top<=10",
          effects: [
            {
              modifier: 5500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "10081": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "order>=3&order_rate<=50&remain_distance<=200&bashin_diff_infront<=1@order>=3&order_rate<=50&remain_distance<=200&bashin_diff_behind<=1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 3
    },
    "100831": {
      alternatives: [
        {
          baseDuration: 6e4,
          condition: "distance_rate>=40&corner==0&slope==2&order_rate>=40&order_rate<=80",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 5e4,
          condition: "distance_rate>=40&corner==0&order_rate>=40&order_rate<=80",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100841": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "is_last_straight==1&track_id==10006&distance_type==3",
          effects: [
            {
              modifier: 5500,
              target: 1,
              type: 22
            }
          ],
          precondition: "phase>=2&order_rate>=50"
        },
        {
          baseDuration: 5e4,
          condition: "is_last_straight==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 22
            }
          ],
          precondition: "phase>=2&order_rate>=50"
        }
      ],
      rarity: 5
    },
    "100851": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "distance_rate>=66&distance_rate<=68&order_rate>=60&order_rate<=90&temptation_count==0",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 22
            },
            {
              modifier: -500,
              target: 7,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100861": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "remain_distance>=999&remain_distance<=1001&order_rate>=20&order_rate<=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100871": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "remain_distance<=400&order<=2&overtake_target_time>=1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            },
            {
              modifier: 3e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100881": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "distance_type==3&remain_distance<=400",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: "change_order_up_middle>=1&is_finalcorner==1&corner!=0&order_rate<=70&order_rate>=40"
        },
        {
          baseDuration: 5e4,
          condition: "remain_distance<=400",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: "is_finalcorner==1&corner!=0&order_rate<=70&order_rate>=40"
        }
      ],
      rarity: 5
    },
    "100891": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "distance_rate>=45&distance_rate<=55&order_rate>=20&order_rate<=50&course_distance>=2400",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 350,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 5e4,
          condition: "distance_rate>=45&distance_rate<=55&order_rate>=20&order_rate<=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100901111": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==3&phase_random==1&order_rate<=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100901211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==2&phase_random==1&order_rate<=50",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100902111": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style==1&slope==1&accumulatetime>=10",
          effects: [
            {
              modifier: 750,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "100902211": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "running_style==1&is_last_straight==1&order==1&bashin_diff_behind<=1",
          effects: [
            {
              modifier: 5500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "10091": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "distance_rate>=50&order==1&bashin_diff_behind<=1@distance_rate>=50&order==2&is_overtake==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            },
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 3
    },
    "100911": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "remain_distance<=300",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: "phase>=2&is_last_straight_onetime==1&order_rate>=30&order_rate<=70&temptation_count==0"
        },
        {
          baseDuration: 5e4,
          condition: "remain_distance<=300",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: "phase>=2&is_last_straight_onetime==1&order_rate>=30&order_rate<=70"
        }
      ],
      rarity: 5
    },
    "100931": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "distance_type==1&phase_firsthalf_random==2&order_rate<=50&order_rate>=20@distance_type==2&phase_firsthalf_random==2&order_rate<=50&order_rate>=20",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 5e4,
          condition: "distance_type==3&phase_firsthalf_random==2&order_rate<=50&order_rate>=20@distance_type==4&phase_firsthalf_random==2&order_rate<=50&order_rate>=20",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100981": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "phase_laterhalf_random==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            },
            {
              modifier: 500,
              target: 1,
              type: 27
            },
            {
              modifier: 500,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "100991": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "is_lastspurt==1&order_rate<=40&order_rate>=30&ground_type==2&lastspurt==2",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: "phase==1&blocked_side_continuetime>=2&corner!=0"
        },
        {
          baseDuration: 4e4,
          condition: "is_lastspurt==1&order_rate<=40&order_rate>=30&ground_type==2",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: "phase==1&blocked_side_continuetime>=2&corner!=0"
        }
      ],
      rarity: 5
    },
    "101001": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "remain_distance>=299&remain_distance<=301&order_rate>=20&order_rate<=40&distance_diff_top<=5&ground_type==2",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            },
            {
              modifier: 2500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 5e4,
          condition: "remain_distance>=299&remain_distance<=301&order_rate>=20&order_rate<=40",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "101001111": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==2&phase_random==1&order_rate<=50",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "101001211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==2&phase_laterhalf_random==0&accumulatetime>=5&order_rate<=50",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "101002111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==2&phase_laterhalf_random==0&accumulatetime>=5&order_rate<=50",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "101002211": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "running_style==2&phase_firsthalf_random==2&order_rate<=50",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            },
            {
              modifier: 5e4,
              target: 1,
              type: 8
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "101041": {
      alternatives: [
        {
          baseDuration: 6e4,
          condition: "corner==3&order==1&track_id==10006&distance_type==3",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            },
            {
              modifier: 350,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 5e4,
          condition: "corner==3&order==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            },
            {
              modifier: 350,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "101051": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "distance_rate>=50&distance_rate<=55&order_rate>=40&order_rate<=80&distance_type==3&activate_count_all>=7",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 5e4,
          condition: "distance_rate>=50&distance_rate<=55&order_rate>=40&order_rate<=80",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "101061": {
      alternatives: [
        {
          baseDuration: 6e4,
          condition: "distance_type==4&order_rate>=40&order_rate<=70&is_finalcorner_laterhalf==1&popularity>=4",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 6e4,
          condition: "order_rate>=40&order_rate<=70&is_finalcorner_laterhalf==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "101071": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "phase>=2&is_last_straight==1&order==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "101081": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "distance_rate>=50&distance_rate<=51&order_rate>=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 3e4,
          condition: "phase>=2&is_activate_other_skill_detail==1&is_finalcorner==1&corner!=0&is_overtake==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "101101111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==3&phase_random==2",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "101101211": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "running_style==3&phase_firsthalf_random==2&order_rate>=40",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            },
            {
              modifier: 5e4,
              target: 1,
              type: 8
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "101102111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==4&phase_random==1",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "101102211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==3&phase_random==1&order_rate>=40",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "10111": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "is_last_straight==1&change_order_onetime<0&order>=3",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 3
    },
    "101201111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==3&is_finalcorner==1&corner!=0&is_overtake==1",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "101201121": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "remain_distance<=201&remain_distance>=199&distance_type==3",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: "is_finalcorner==1&change_order_onetime<0"
        }
      ],
      rarity: 6
    },
    "101201211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==4&phase_firsthalf_random==3&is_lastspurt==1",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: "phase>=2&distance_diff_rate>=50"
        }
      ],
      rarity: 6
    },
    "101202111": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "running_style==4&phase_random==1&order_rate>=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "101202211": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "running_style==4&distance_type==3&phase_firsthalf_random==2",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: "distance_rate>=66&temptation_count==0"
        }
      ],
      rarity: 6
    },
    "101301111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==4&phase_random==1&order_rate<=50",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "101301211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==2&phase_laterhalf_random==0&order_rate<=50",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "101302111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==4&phase_random==1",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "101302211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "straight_random==1",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "101303111": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_type==4&phase_laterhalf_random==1&order_rate<=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "101303211": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "is_badstart==0&running_style==2&distance_type==4&phase_firsthalf_random==1",
          effects: [
            {
              modifier: 950,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "101401111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==3&phase_random==0",
          effects: [
            {
              modifier: 15e4,
              target: 1,
              type: 8
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "101401211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==2&phase_laterhalf_random==0&order_rate<=50",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "101402111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==2&phase_random==2&order_rate>50",
          effects: [
            {
              modifier: 5e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "101402211": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "running_style==3&is_finalcorner==1&corner!=0&is_behind_in==1&change_order_onetime<0",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "10141": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "is_last_straight==1&hp_per>=30&order<=2",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            },
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 3
    },
    "101501111": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "running_style==2&is_finalcorner_random==1&order_rate<=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "101501211": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==3&phase_random==1&order_rate<=50",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "101502111": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "corner_random==1@corner_random==2@corner_random==3@corner_random==4",
          effects: [
            {
              modifier: 750,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "101502121": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==4&phase==1&corner!=0",
          effects: [
            {
              modifier: 150,
              target: 1,
              type: 9
            },
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "101502211": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==4&phase_laterhalf_random==1&order_rate<=50",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "101601111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "straight_random==1",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "101601211": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "is_lastspurt==1&phase_firsthalf_random==3",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "101602111": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "running_style==2&distance_rate>=50&is_overtake==1@running_style==3&distance_rate>=50&is_overtake==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "101602211": {
      alternatives: [
        {
          baseDuration: 12e3,
          condition: "distance_type==4&running_style==2&phase==2",
          effects: [
            {
              modifier: 5e3,
              target: 1,
              type: 31
            }
          ],
          precondition: "distance_diff_top<=10&distance_rate>=60&phase==1"
        }
      ],
      rarity: 6
    },
    "101701111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==3&phase_random==2",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "101701211": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "all_corner_random==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "101702111": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style==2&phase_laterhalf_random==0&order_rate<=50",
          effects: [
            {
              modifier: 750,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "101702211": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "season==3",
          effects: [
            {
              modifier: 8e5,
              target: 1,
              type: 1
            },
            {
              modifier: 8e5,
              target: 1,
              type: 3
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "101801111": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "running_style==2&phase_random==2&order_rate<=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "101801211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "phase_random==2",
          effects: [
            {
              modifier: 350,
              target: 1,
              type: 28
            },
            {
              modifier: 1500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "101802111": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_type==2&is_overtake==1&accumulatetime>=5",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "101802211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "all_corner_random==1",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            },
            {
              modifier: 1500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "10181": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "is_finalcorner==1&corner!=0&order>=3&change_order_onetime<0",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 3
    },
    "101901111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "near_count>=3&accumulatetime>=5",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "101901211": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "ground_type==2&phase_random==2",
          effects: [
            {
              modifier: 350,
              target: 1,
              type: 28
            },
            {
              modifier: 3e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "101901221": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "ground_type==1&phase_random==2&distance_type==3",
          effects: [
            {
              modifier: 3e3,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 4e4,
          condition: "ground_type==2&phase_random==2&distance_type==3",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "101902111": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "phase==1&change_order_onetime<0",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "101902211": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "ground_type==2&phase_random==1&order_rate>=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "102001111": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_type==4&phase_random==1&bashin_diff_behind>=1&order==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "102001121": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "distance_type==3&phase_random==1",
          effects: [
            {
              modifier: 750,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "102001211": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "running_style==1&phase_random==1&order_rate<=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "102002111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==1&phase_random==1&order_rate<=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "102002211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==1&phase<=1&change_order_onetime>0&accumulatetime>=5@running_style==1&phase<=1&blocked_side_continuetime>=2&accumulatetime>=5",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "102101111": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "running_style==3&phase_random==1&order_rate>=40",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "102101121": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "running_style==3&phase_random==1&order_rate>=40",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            },
            {
              modifier: 350,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "102101211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "activate_count_middle>=3",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "102102111": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==3&phase_random==1&order_rate<=50",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "102102211": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "phase==1&change_order_onetime<0",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "102201111": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "running_style==2&is_finalcorner_random==1&order_rate<=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "102201211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==2&down_slope_random==1",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "102202111": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==2&phase_random==1&order_rate<=50",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "102202211": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "running_style==2&phase_firsthalf_random==2&order_rate<=50",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            },
            {
              modifier: 5e4,
              target: 1,
              type: 8
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "102301111": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style==2&phase_laterhalf_random==0&order_rate<=50",
          effects: [
            {
              modifier: 750,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "102301211": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "distance_type==4&phase_random==1",
          effects: [
            {
              modifier: 750,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "102302111": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "distance_type==4&is_overtake==1&accumulatetime>=5",
          effects: [
            {
              modifier: 750,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "102302211": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "is_lastspurt==1&phase_firsthalf_random==3",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "102401111": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "phase==1&corner==0",
          effects: [
            {
              modifier: 750,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "102401211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "infront_near_lane_time>=1&is_lastspurt==1&hp_per>=1",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            },
            {
              modifier: 250,
              target: 1,
              type: 28
            },
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "102402111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==3&phase==1&blocked_front_continuetime>=1",
          effects: [
            {
              modifier: -300,
              target: 9,
              type: 9
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "102402211": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "corner_random==1@corner_random==2@corner_random==3@corner_random==4",
          effects: [
            {
              modifier: 750,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "10241": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "is_finalcorner==1&blocked_side_continuetime>=2&order<=3",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            },
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 3
    },
    "102501111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==3&phase_random==1&order_rate>=40",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "102501211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==4&phase_random==1&order>=5",
          effects: [
            {
              modifier: -100,
              target: 9,
              type: 9
            },
            {
              modifier: 350,
              target: 1,
              type: 9
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "102502111": {
      alternatives: [
        {
          baseDuration: 9e3,
          condition: "running_style==4&is_lastspurt==1&corner==0",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 3e4,
          condition: "is_activate_other_skill_detail==1&is_last_straight==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "102502211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==4&running_style==4&phase_firsthalf_random==2&lastspurt==2",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "102601111": {
      alternatives: [
        {
          baseDuration: 12e3,
          condition: "running_style==1&phase==0",
          effects: [
            {
              modifier: 5e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "102601211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==3&phase_random==1&order<=3",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "102602111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==1&phase_random==1&order_rate<=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "102602211": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "always==1",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 10
            },
            {
              modifier: 1e5,
              target: 1,
              type: 32
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "102701111": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==3&phase_random==1&order_rate<=50",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "102701211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==3&is_finalcorner==1&corner!=0&is_behind_in==1&change_order_onetime<0",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "102702111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==2&down_slope_random==1",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "102702211": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "down_slope_random==1",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "10271": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "phase>=2&corner!=0&order_rate>=65&order_rate<=70",
          effects: [
            {
              modifier: 3e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 3
    },
    "102801111": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_type==1&phase_random==1",
          effects: [
            {
              modifier: 350,
              target: 1,
              type: 28
            },
            {
              modifier: 3e3,
              target: 1,
              type: 31
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "102801211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==2&phase_random==1",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "102901111": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "infront_near_lane_time>=1&is_lastspurt==1&hp_per>=1",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            },
            {
              modifier: 250,
              target: 1,
              type: 28
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "102901211": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "running_style==2&down_slope_random==1",
          effects: [
            {
              modifier: 3e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "102902111": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "phase_random==1&running_style==2",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "102902211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "all_corner_random==1",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "103001111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==2&down_slope_random==1",
          effects: [
            {
              modifier: 3e3,
              target: 1,
              type: 31
            },
            {
              modifier: 1500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "103001211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==4&phase_random==1",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "103002111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==2&phase_laterhalf_random==0&order_rate<=50",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "103002211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "phase==1&order_rate<=50&temptation_opponent_count_behind>=1",
          effects: [
            {
              modifier: -300,
              target: 20,
              type: 9
            },
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "103101111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==1&slope==1&accumulatetime>=10",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "103101211": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_type==3&phase_random==1&order<=3",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: -1500,
              target: 10,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "103102111": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "always==1",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 10
            },
            {
              modifier: 1e5,
              target: 1,
              type: 32
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "103102211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==1&all_corner_random==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "103201111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==3&phase_random==2",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "103201211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==2&phase_random==1&order_rate<=50",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "103202111": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "running_style==2&distance_type==3&base_speed>=1200&base_wiz>=1200",
          effects: [
            {
              modifier: 1e6,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        },
        {
          baseDuration: -1,
          condition: "running_style==2&distance_type==3&base_speed>=1200&base_wiz<1200",
          effects: [
            {
              modifier: 8e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "103202211": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "phase_random==1&running_style==2",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "10321": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_rate>=50&corner!=0&order>=3&order_rate<=40",
          effects: [
            {
              modifier: 350,
              target: 1,
              type: 9
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 3
    },
    "103301111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==4&infront_near_lane_time>=1&accumulatetime>=10",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "103301211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==4&phase_firsthalf_random==3&is_lastspurt==1",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: "phase>=2&distance_diff_rate>=50"
        }
      ],
      rarity: 6
    },
    "103401111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "activate_count_middle>=3",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "103401211": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "ground_type==2&phase_random==1&order_rate>=50",
          effects: [
            {
              modifier: 750,
              target: 1,
              type: 9
            },
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "103401221": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "distance_type==3&phase_random==1&order_rate>=50",
          effects: [
            {
              modifier: 350,
              target: 1,
              type: 9
            },
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "103402111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==4&is_finalcorner==1&corner!=0&lane_type==0",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "103402211": {
      alternatives: [
        {
          baseDuration: 9e3,
          condition: "running_style==4&is_lastspurt==1&corner==0",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            },
            {
              modifier: 5e4,
              target: 1,
              type: 8
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "103501111": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "running_style==3&is_overtake==1&accumulatetime>=5",
          effects: [
            {
              modifier: 3e3,
              target: 1,
              type: 31
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "103501211": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "running_style==3&phase_random==1&order_rate>=40",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "103502111": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "running_style==3&up_slope_random==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "103502211": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_type==3&is_last_straight==1&phase>=2&order_rate>=20&order_rate<=60",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "10351": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "is_last_straight==1&order<=5",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: "is_finalcorner==1&blocked_side_continuetime>=2"
        }
      ],
      rarity: 3
    },
    "103601111": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==3&phase_random==1&order_rate>=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "103601211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==4&straight_random==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 1500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "103602111": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "distance_type==4&phase_random==1",
          effects: [
            {
              modifier: -100,
              target: 9,
              type: 9
            },
            {
              modifier: 550,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "103602211": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_type==4&is_finalcorner==1&corner!=0&lane_type==0",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "103701111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "phase_random==2",
          effects: [
            {
              modifier: 350,
              target: 1,
              type: 28
            },
            {
              modifier: 2500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "103701211": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "is_lastspurt==1&phase_firsthalf_random==3",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "103702111": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_type==3&phase_random==2",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "103702121": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "distance_type==3&phase_random==1",
          effects: [
            {
              modifier: 750,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "103702211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==3&straight_random==1",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "103801111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==2&phase_random==2&order_rate<=50",
          effects: [
            {
              modifier: -5e4,
              target: 10,
              type: 8
            },
            {
              modifier: 1500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "103801211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==1&phase_random==0&order_rate<=50&accumulatetime>=5",
          effects: [
            {
              modifier: -2500,
              target: 10,
              type: 21
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "103802111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==1&phase_random==0&order_rate<=50&accumulatetime>=5",
          effects: [
            {
              modifier: -2500,
              target: 10,
              type: 21
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "103802121": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_type==1&phase_laterhalf_random==0&order_rate<=50&accumulatetime>=5",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "103802211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==1&phase_random==2",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            },
            {
              modifier: 5e4,
              target: 1,
              type: 8
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "103901111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "infront_near_lane_time>=1&is_lastspurt==1&hp_per>=1",
          effects: [
            {
              modifier: 5e3,
              target: 1,
              type: 31
            },
            {
              modifier: 250,
              target: 1,
              type: 28
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "103901211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==3&is_finalcorner==1&corner!=0&is_behind_in==1&change_order_onetime<0",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "103902111": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "running_style==3&is_last_straight==1&order>=2&distance_diff_top<=10",
          effects: [
            {
              modifier: 5500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "103902211": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==2&down_slope_random==1@distance_type==3&down_slope_random==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "104001111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==2&phase_laterhalf_random==0&order_rate>50",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: -2e3,
              target: 9,
              type: 21
            },
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "104001211": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "running_style==3&phase_firsthalf_random==2&order_rate>=40",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            },
            {
              modifier: 5e4,
              target: 1,
              type: 8
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "104002111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==2&phase_random==0&order_rate>50&accumulatetime>=3",
          effects: [
            {
              modifier: -3e3,
              target: 9,
              type: 31
            },
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "104002211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==3&phase_laterhalf_random==0&order_rate>=40",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "104101111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==1&phase_random==2",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "104101211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==1&phase==1&bashin_diff_behind>=3&order==1",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "104102111": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==1&phase_laterhalf_random==1&order_rate<=50",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "104102211": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_type==1&straight_random==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "10411": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "distance_rate>=50&order<=3&blocked_side_continuetime>=2",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 3
    },
    "104201111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==1&straight_random==1@distance_type==2&straight_random==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 1500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "104201211": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_type==2&is_overtake==1&accumulatetime>=5@distance_type==1&is_overtake==1&accumulatetime>=5",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "104301111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "ground_type==2&phase_random==3&order_rate<=50&is_lastspurt==1",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "104301211": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "ground_type==2&ground_condition==3@ground_type==2&ground_condition==4",
          effects: [
            {
              modifier: 8e5,
              target: 1,
              type: 1
            },
            {
              modifier: 8e5,
              target: 1,
              type: 3
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "104301221": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "ground_type==2&ground_condition>=3",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 1
            },
            {
              modifier: 4e5,
              target: 1,
              type: 3
            },
            {
              modifier: 2e5,
              target: 1,
              type: 32
            }
          ],
          precondition: ""
        },
        {
          baseDuration: -1,
          condition: "ground_type==2&ground_condition<=2",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 1
            },
            {
              modifier: 4e5,
              target: 1,
              type: 3
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "104401111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==4&slope==2&accumulatetime>=10",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "104401211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==4&phase_random==2&order>=2",
          effects: [
            {
              modifier: -2500,
              target: 4,
              type: 21
            },
            {
              modifier: 1500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "104401221": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "running_style==4&phase_random==2",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "104501111": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "running_style==2&phase_random==2&order_rate<=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "104501211": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "corner_random==1@corner_random==2@corner_random==3@corner_random==4",
          effects: [
            {
              modifier: 750,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "104502111": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "all_corner_random==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "104502211": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "distance_type==3&phase==1&blocked_front_continuetime>=1",
          effects: [
            {
              modifier: -300,
              target: 9,
              type: 9
            },
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "10451": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "phase_random==1&order>=2&order_rate<=40",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 3
    },
    "104601111": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "phase_random==0",
          effects: [
            {
              modifier: 450,
              target: 1,
              type: 28
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "104601121": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "phase_random==2",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "104601211": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "ground_type==2&phase==1&blocked_side_continuetime>=2",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "104602111": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "ground_type==2&phase==1&blocked_side_continuetime>=2",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "104602211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "ground_type==2&phase_random==2&order_rate<=50",
          effects: [
            {
              modifier: 5e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "104701111": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style==2&phase_random==1&order_rate<=50",
          effects: [
            {
              modifier: 750,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "104701121": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==2&phase_random==1&order_rate<=50",
          effects: [
            {
              modifier: 150,
              target: 1,
              type: 9
            },
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "104701211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==3&all_corner_random==1@distance_type==4&all_corner_random==1",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "104801111": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "running_style==3&phase_firsthalf_random==2@running_style==2&phase_firsthalf_random==2",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            },
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "104801211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==2&phase_random==1@running_style==3&phase_random==1",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "104802111": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "distance_type==3&is_finalcorner_random==1&order_rate>=40&track_id==10006",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            },
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 18e3,
          condition: "distance_type==3&is_finalcorner_random==1&order_rate>=40&track_id!=10006",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "104802211": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "running_style==3&distance_type==3&is_finalcorner_random==1&order_rate>=30&order_rate<=80&track_id==10006",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 24e3,
          condition: "running_style==3&is_finalcorner_random==1&order_rate>=30&order_rate<=80&track_id!=10006&distance_type!=3@running_style==3&is_finalcorner_random==1&order_rate>=30&order_rate<=80&track_id==10006&distance_type!=3@running_style==3&is_finalcorner_random==1&order_rate>=30&order_rate<=80&track_id!=10006&distance_type==3",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "104901111": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "distance_rate_after_random==50",
          effects: [
            {
              modifier: 5500,
              target: 1,
              type: 27
            },
            {
              modifier: -1e4,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "104901211": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "popularity<=3&random_lot==30",
          effects: [
            {
              modifier: 1e6,
              target: 1,
              type: 1
            },
            {
              modifier: 1e6,
              target: 1,
              type: 3
            },
            {
              modifier: 1e6,
              target: 1,
              type: 4
            }
          ],
          precondition: ""
        },
        {
          baseDuration: -1,
          condition: "popularity>=4&random_lot==60",
          effects: [
            {
              modifier: 1e6,
              target: 1,
              type: 1
            },
            {
              modifier: 1e6,
              target: 1,
              type: 3
            },
            {
              modifier: 1e6,
              target: 1,
              type: 4
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "105001111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==4&phase_random==1&distance_diff_rate>=75",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "105001211": {
      alternatives: [
        {
          baseDuration: 9e3,
          condition: "running_style==4&is_lastspurt==1&corner==0",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            },
            {
              modifier: 5e4,
              target: 1,
              type: 8
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "105002111": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "phase_random==1&running_style==4&order_rate>=75",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 350,
              target: 1,
              type: 28
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "105002211": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_type==3&phase_firsthalf_random==2&order_rate>=40",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "105101111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "straight_random==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "105101121": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "straight_random==1",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "105101211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==2&down_slope_random==1",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "105102111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==2&all_corner_random==1",
          effects: [
            {
              modifier: 1500,
              target: 11,
              type: 27
            },
            {
              modifier: 3e3,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "105102211": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==1&down_slope_random==1@distance_type==2&down_slope_random==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "105201111": {
      alternatives: [
        {
          baseDuration: 2e4,
          condition: "phase<=1&accumulatetime>=5&blocked_front_continuetime>=1",
          effects: [
            {
              modifier: 750,
              target: 1,
              type: 9
            },
            {
              modifier: 350,
              target: 1,
              type: 28
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "105201211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "phase==1&change_order_onetime>0",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "105202111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "phase_random==0",
          effects: [
            {
              modifier: 450,
              target: 1,
              type: 28
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "105202211": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "running_style==3&is_overtake==1&accumulatetime>=5",
          effects: [
            {
              modifier: 3e3,
              target: 1,
              type: 31
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "10521": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "is_finalcorner==1&corner!=0&order_rate>50&near_count>=1",
          effects: [
            {
              modifier: 350,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 3
    },
    "105301111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==3&is_finalcorner==1&corner!=0&is_behind_in==1&change_order_onetime<0",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "105301211": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "distance_type==2&is_finalcorner_random==1&order_rate>=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "105302111": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "running_style==3&phase_firsthalf_random==2&order_rate>=40",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 3e4,
          condition: "is_activate_other_skill_detail==1&remain_distance<=201&remain_distance>=199",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "105302211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==1&phase_random==2",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 3e4,
          condition: "is_activate_other_skill_detail==1&remain_distance<=201&remain_distance>=199",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "105401111": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "running_style==3&phase_random==1&order_rate>=40",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "105401211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==1&phase_random==2&order_rate>50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "10541": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "remain_distance<=150&order_rate<=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: "order_rate>=45&distance_rate>=50&change_order_onetime<0"
        }
      ],
      rarity: 3
    },
    "105501111": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==3&phase_random==1&order_rate>=50",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "105501211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "infront_near_lane_time>=1&is_lastspurt==1&hp_per>=1&remain_distance>=600",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            },
            {
              modifier: 250,
              target: 1,
              type: 28
            },
            {
              modifier: 1500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 3e4,
          condition: "infront_near_lane_time>=1&is_lastspurt==1&hp_per>=1",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            },
            {
              modifier: 250,
              target: 1,
              type: 28
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "105601111": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_type==4&phase_random==2",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "105601211": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "post_number==7",
          effects: [
            {
              modifier: 8e5,
              target: 1,
              type: 1
            },
            {
              modifier: 8e5,
              target: 1,
              type: 2
            },
            {
              modifier: 8e5,
              target: 1,
              type: 3
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "105602111": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_type==4&phase==2&change_order_onetime<0",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "105602211": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_type==4&is_finalcorner==1&corner!=0&lane_type==0",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "10561": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "phase>=2&order>=3&blocked_front==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 3
    },
    "105701111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==3&corner_random==3&order_rate>=50@distance_type==4&corner_random==3&order_rate>=50",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "105701211": {
      alternatives: [
        {
          baseDuration: 9e3,
          condition: "running_style==4&is_lastspurt==1&corner==0",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            },
            {
              modifier: 5e4,
              target: 1,
              type: 8
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "105801111": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "running_style==2&is_finalcorner_random==1&order_rate<=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "105801211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "phase==1&change_order_onetime>0",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "105802111": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "running_style==2&phase_firsthalf_random==2&order_rate<=50",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            },
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "105802121": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "running_style==2&phase_firsthalf_random==2&order_rate<=50",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 3e4,
          condition: "is_activate_other_skill_detail==1&is_last_straight==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "105802211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "corner_random==1@corner_random==2@corner_random==3@corner_random==4",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "105901111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==3&phase_random==2&order_rate>50",
          effects: [
            {
              modifier: -300,
              target: 4,
              type: 9
            },
            {
              modifier: 1500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "105901211": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10008",
          effects: [
            {
              modifier: 8e5,
              target: 1,
              type: 2
            },
            {
              modifier: 8e5,
              target: 1,
              type: 5
            },
            {
              modifier: 8e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "105902111": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "running_style==3&distance_rate_after_random==50&order_rate>=30&order_rate<=80",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "105902211": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_type==3&phase_firsthalf_random==2&order_rate>=40",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "106001111": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_type==3&phase>=2&blocked_front_continuetime>=1",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "106001211": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "running_style==3&phase_random==2",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "106002111": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_type==3&phase_random==2",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "106002211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "infront_near_lane_time>=1&is_lastspurt==1&hp_per>=1",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            },
            {
              modifier: 250,
              target: 1,
              type: 28
            },
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "106003111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "infront_near_lane_time>=3&accumulatetime>=10",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "106003211": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_type==3&running_style==3&phase_firsthalf_random==2&order_rate>=40",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "10601": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "phase>=2&order==3&bashin_diff_behind<=1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 3
    },
    "106101111": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_type==1&phase_random==2&order_rate>50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "106101211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==3&phase_random==1",
          effects: [
            {
              modifier: 15e4,
              target: 1,
              type: 8
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "106102111": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "running_style==3&is_finalcorner==1&corner!=0&is_behind_in==1&change_order_onetime<0",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "106102211": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "season==1@season==5",
          effects: [
            {
              modifier: 8e5,
              target: 1,
              type: 1
            },
            {
              modifier: 8e5,
              target: 1,
              type: 3
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "10611": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "temptation_count==0&remain_distance<=201&remain_distance>=199&order>=4&order_rate<=70",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 3
    },
    "106201111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "phase==1&is_surrounded==1",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "106201211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==4&phase==2&change_order_onetime<0",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            },
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "106202111": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style==3&phase_firsthalf_random==1",
          effects: [
            {
              modifier: 750,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "106202211": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_type==3&phase_firsthalf_random==2&order_rate>=40",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "10621": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "distance_rate>=50&phase==1&order>=3&order_rate<=70",
          effects: [
            {
              modifier: 350,
              target: 1,
              type: 9
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 3
    },
    "106301111": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style==2&distance_rate>=50&distance_rate<=51@running_style==3&distance_rate>=50&distance_rate<=51",
          effects: [
            {
              modifier: 750,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "106301211": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "running_style==2&distance_rate>=50&distance_rate<=51@running_style==3&distance_rate>=50&distance_rate<=51",
          effects: [
            {
              modifier: 5500,
              target: 1,
              type: 27
            },
            {
              modifier: -200,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "10631": {
      alternatives: [
        {
          baseDuration: 6e4,
          condition: "is_lastspurt==1&phase==3&temptation_count==0",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 3
    },
    "106401111": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "behind_near_lane_time>=3&accumulatetime>=10",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "106401211": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_type==4&phase_random==1&bashin_diff_behind>=1&order==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "106402111": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_type==4&straight_random==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "106402211": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==4&phase_random==1&track_id==10005&motivation==5&is_used_skill_id==202051",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            },
            {
              modifier: 550,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 24e3,
          condition: "distance_type==4&phase_random==1&track_id==10005&motivation<=4&is_used_skill_id==202051@distance_type==4&phase_random==1&track_id!=10005&is_used_skill_id==202051",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            },
            {
              modifier: 350,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "106501111": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_type==2&phase_random==1&order_rate<=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "106501211": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_type==2&phase_laterhalf_random==1&order_rate<=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "106601111": {
      alternatives: [
        {
          baseDuration: 27e3,
          condition: "phase_firsthalf_random==1&running_style==1",
          effects: [
            {
              modifier: 5500,
              target: 1,
              type: 27
            },
            {
              modifier: -400,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "106601211": {
      alternatives: [
        {
          baseDuration: 12e3,
          condition: "running_style==1&phase==0",
          effects: [
            {
              modifier: 5e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "10661": {
      alternatives: [
        {
          baseDuration: 13e4,
          condition: "distance_rate>=34&distance_rate<=36&order==1&bashin_diff_behind>=1",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 5e6,
          condition: "phase==3&is_activate_other_skill_detail==1",
          effects: [
            {
              modifier: -500,
              target: 1,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 3
    },
    "106701111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==3&phase_laterhalf_random==0&order_rate>=40",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "106701121": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==3&phase_laterhalf_random==0&order_rate>=40",
          effects: [
            {
              modifier: 150,
              target: 1,
              type: 9
            },
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "106701211": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "rotation==1",
          effects: [
            {
              modifier: 8e5,
              target: 1,
              type: 1
            },
            {
              modifier: 8e5,
              target: 1,
              type: 3
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "106702111": {
      alternatives: [
        {
          baseDuration: 15e3,
          condition: "distance_type==4&running_style==3&is_lastspurt==1&order_rate>=40",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            },
            {
              modifier: -50,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "106702211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==4&phase_random==1&order>=5",
          effects: [
            {
              modifier: -100,
              target: 9,
              type: 9
            },
            {
              modifier: 350,
              target: 1,
              type: 9
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "106703111": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_type==3&phase_firsthalf_random==2&order_rate>=40",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "106703211": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "track_id==10201&distance_type==3&all_corner_random==1&motivation==5",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 3e4,
          condition: "track_id!=10201&distance_type==3&all_corner_random==1@track_id==10201&all_corner_random==1&motivation<=4&distance_type==3",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "106801111": {
      alternatives: [
        {
          baseDuration: 12e3,
          condition: "running_style==1&phase==0",
          effects: [
            {
              modifier: 5e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "106801211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==4&straight_random==1",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "106802111": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "running_style==1&phase_random==1&order_rate<=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "106802211": {
      alternatives: [
        {
          baseDuration: 12e3,
          condition: "running_style==1&phase==0",
          effects: [
            {
              modifier: 5e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "106803111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==4&running_style==1&phase_firsthalf_random==2&lastspurt==2",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 3e4,
          condition: "is_activate_other_skill_detail==1&is_last_straight==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "106803211": {
      alternatives: [
        {
          baseDuration: 9e3,
          condition: "distance_type==4&running_style==1&is_lastspurt==1&corner==0&order<=3",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 3e4,
          condition: "is_activate_other_skill_detail==1&is_last_straight==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "106901111": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "running_style==2&is_finalcorner_random==1&order_rate<=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "106901211": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "season==1@season==5",
          effects: [
            {
              modifier: 8e5,
              target: 1,
              type: 1
            },
            {
              modifier: 8e5,
              target: 1,
              type: 3
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "106902111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "straight_random==1",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "106902211": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==3&phase==1&order_rate<=80&order_rate>=30&blocked_side_continuetime>=2",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 550,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "107001111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==3&phase>=2&is_last_straight==1&order_rate>=20&order_rate<=60",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "107001211": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==3&phase_random==1&order_rate<=50",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "107101111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==2&phase_random==1&order_rate<=50",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "107101211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==3&is_last_straight==1&phase>=2&order_rate>=20&order_rate<=60",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "107102111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==2&phase_laterhalf_random==1",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "107102211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==2&distance_type==3&is_last_straight==1&phase>=2",
          effects: [
            {
              modifier: 5500,
              target: 1,
              type: 27
            },
            {
              modifier: -200,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "107201111": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "phase==1&change_order_onetime<0",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "107201211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==3&is_finalcorner==1&overtake_target_time>=2",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "107201221": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "phase>=2&is_finalcorner==1&is_overtake==1&distance_type==3",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "107401111": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "phase==1&change_order_onetime>0",
          effects: [
            {
              modifier: 750,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "107401211": {
      alternatives: [
        {
          baseDuration: 12e3,
          condition: "distance_type==4&phase_firsthalf_random==1&order_rate>=40&order_rate<=80",
          effects: [
            {
              modifier: 950,
              target: 1,
              type: 9
            },
            {
              modifier: -1500,
              target: 1,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "107402111": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "running_style==3&phase_random==1&base_stamina>=1200",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 4e4,
          condition: "running_style==3&phase_random==1&base_stamina<1200",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "107402211": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "distance_type==4&phase==2&change_order_onetime<0&base_stamina>=1200",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 4e4,
          condition: "distance_type==4&phase==2&change_order_onetime<0",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "107601111": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "running_style==3&phase_random==1",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "107601211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==4&running_style==3&phase_firsthalf_random==2&lastspurt==2",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "107701111": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "ground_condition==1&ground_type==1",
          effects: [
            {
              modifier: 8e5,
              target: 1,
              type: 3
            },
            {
              modifier: 8e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        },
        {
          baseDuration: -1,
          condition: "ground_condition!=1&ground_type==1",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 3
            },
            {
              modifier: 4e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "107701211": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==4&phase_laterhalf_random==1&order_rate<=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 9e3,
          condition: "is_activate_other_skill_detail==1&is_lastspurt==1",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "107801111": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_type==2&phase_random==1&order_rate<=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "107801211": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "running_style==2&order>=2&distance_diff_top<=5&distance_rate>=60&phase==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "107801221": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "running_style==2&order>=3&distance_rate>=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "108301111": {
      alternatives: [
        {
          baseDuration: 15e3,
          condition: "distance_type==4&running_style==3&is_lastspurt==1&order_rate>=40&track_id==10005",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            },
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 15e3,
          condition: "distance_type==4&running_style==3&is_lastspurt==1&order_rate>=40",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            },
            {
              modifier: -200,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "108301211": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==3&phase_laterhalf_random==1&order_rate>=50@distance_type==4&phase_laterhalf_random==1&order_rate>=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "108302111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==3&phase==1&order_rate<=80&order_rate>=30&blocked_side_continuetime>=2",
          effects: [
            {
              modifier: 1500,
              target: 11,
              type: 27
            },
            {
              modifier: 3e3,
              target: 1,
              type: 27
            },
            {
              modifier: 350,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "108302211": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_type==3&running_style==3&phase_firsthalf_random==2&order_rate>=40",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "108401111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==4&phase_firsthalf_random==3&is_lastspurt==1",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: "phase>=2&distance_diff_rate>=50"
        }
      ],
      rarity: 6
    },
    "108401211": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "base_speed>=1000&base_power>=1000&distance_type==2@base_speed>=1000&base_power>=1000&distance_type==3",
          effects: [
            {
              modifier: 8e5,
              target: 1,
              type: 1
            },
            {
              modifier: 8e5,
              target: 1,
              type: 3
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "108501111": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "running_style==3&order_rate>=40&is_finalcorner_random==1",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            },
            {
              modifier: -1500,
              target: 9,
              type: 21
            },
            {
              modifier: -1500,
              target: 10,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "108501211": {
      alternatives: [
        {
          baseDuration: 2e4,
          condition: "distance_type==1&phase>=2&order_rate>=50&is_overtake==1@distance_type==2&phase>=2&order_rate>=50&is_overtake==1",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            },
            {
              modifier: -1500,
              target: 9,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "108601111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==2&corner_random==3&order_rate<=50@distance_type==3&corner_random==3&order_rate<=50",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "108601211": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_type==2&phase_random==1@distance_type==3&phase_random==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "108701111": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "running_style==1&phase==0",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "108701211": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==1&phase_laterhalf_random==1&order_rate<=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "108801111": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "running_style==3&phase_random==1&order_rate>=40",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "108801211": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "distance_type==3&course_distance>=2200&course_distance<=2400&phase_firstquarter_random==2&order_rate>=40",
          effects: [
            {
              modifier: 5e3,
              target: 1,
              type: 31
            },
            {
              modifier: -200,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 18e3,
          condition: "distance_type==3&course_distance<2200&phase_firsthalf_random==2&order_rate>=40@distance_type==3&course_distance>2400&phase_firsthalf_random==2&order_rate>=40",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "108901111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==3&running_style==2&phase_laterhalf_random==1&order_rate<=50&course_distance==2400",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 3e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 3e4,
          condition: "distance_type==3&running_style==2&phase_laterhalf_random==1&order_rate<=50&course_distance!=2400",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            },
            {
              modifier: 3e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "108901211": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "is_lastspurt==1&phase_firsthalf_random==3",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "109101111": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==2&down_slope_random==1@distance_type==3&down_slope_random==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "109101211": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "running_style==3&distance_rate_after_random==50&order_rate>=30&order_rate<=80",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "109301111": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "distance_type==1&running_style==2&is_finalcorner_random==1&order_rate<=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 1500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 18e3,
          condition: "distance_type!=1&running_style==2&is_finalcorner_random==1&order_rate<=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "109301211": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "running_style==2&phase_firsthalf_random==2&order_rate<=50",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 3e4,
          condition: "is_activate_other_skill_detail==1&remain_distance<=201&remain_distance>=199",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "109801111": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "ground_type==2&phase_laterhalf_random==1&order_rate<=50",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "109801211": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "ground_type==2&base_power>=1200",
          effects: [
            {
              modifier: 1e6,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        },
        {
          baseDuration: -1,
          condition: "ground_type==2&base_power>=1000&base_power<1200",
          effects: [
            {
              modifier: 8e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "109901111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==2&phase_laterhalf_random==0&order_rate<=50",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "109901211": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "ground_type==2&phase==1&blocked_side_continuetime>=2",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "1100011": {
      alternatives: [
        {
          baseDuration: 2e4,
          condition: "always==1",
          effects: [
            {
              modifier: -18e4,
              target: 1,
              type: 31
            },
            {
              modifier: 1e3,
              target: 1,
              type: 14
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "110001111": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_type==2&is_overtake==1&accumulatetime>=5",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "110001211": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "ground_type==2&accumulatetime>=5&infront_near_lane_time>=3",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "110011": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "phase==1&order>=2&order_rate<=70&activate_count_middle>=2",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110021": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "distance_rate>=66&distance_rate<=68&corner==3&order==1",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 22
            }
          ],
          precondition: "phase==1&bashin_diff_behind>=3&order==1"
        },
        {
          baseDuration: 5e4,
          condition: "distance_rate>=66&distance_rate<=68&order==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110031": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "is_last_straight==1",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: "is_finalcorner==1&is_overtake==1&order<=5&order_rate<=50&overtake_target_no_order_up_time>=2"
        }
      ],
      rarity: 5
    },
    "110041": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "distance_rate>=50&activate_count_heal>=1&order<=3",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110051": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "is_finalcorner==1&change_order_onetime<0&order_rate<=40",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110061": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "activate_count_heal>=3&distance_rate>=50",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            },
            {
              modifier: 3e3,
              target: 1,
              type: 31
            },
            {
              modifier: 350,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110071": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "distance_rate_after_random==50",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            },
            {
              modifier: 2e4,
              target: 1,
              type: 37
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110081": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "slope==0@slope==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: "phase>=1&slope==2&order_rate>=50&order_rate<=80&track_id==10006"
        },
        {
          baseDuration: 4e4,
          condition: "slope==0@slope==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: "phase>=1&slope==2&order_rate>=50&order_rate<=80"
        }
      ],
      rarity: 5
    },
    "110091": {
      alternatives: [
        {
          baseDuration: 6e4,
          condition: "distance_rate>=50&corner==0&order==1&bashin_diff_behind<=1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 6e4,
          condition: "distance_rate>=50&corner==0&order<=2",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110101": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "distance_diff_top<=5&order>=2&order_rate<=40&remain_distance<=201&remain_distance>=199",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 1500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 5e4,
          condition: "order>=2&order_rate<=40&remain_distance<=201&remain_distance>=199",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110111": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "phase==1&change_order_onetime>0&order_rate>=40",
          effects: [
            {
              modifier: 750,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110121": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_rate>=60&phase==1&slope==2&order_rate>=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: "change_order_up_middle>=3"
        }
      ],
      rarity: 5
    },
    "110131": {
      alternatives: [
        {
          baseDuration: 6e4,
          condition: "phase>=2&is_finalcorner==1&order<=4&overtake_target_time>=1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110141": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "is_finalcorner==1&corner!=0&is_overtake==1&order>=4&order_rate<=75",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110151": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "remain_distance<=401&remain_distance>=399&order_rate<=40&activate_count_all>=7",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 5e4,
          condition: "remain_distance<=401&remain_distance>=399&order_rate<=40&activate_count_all<=6",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110161": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "distance_type==4&phase>=2&is_finalcorner_laterhalf==1&order_rate<=40",
          effects: [
            {
              modifier: 5500,
              target: 1,
              type: 27
            }
          ],
          precondition: "phase==1&blocked_side_continuetime>=2"
        },
        {
          baseDuration: 5e4,
          condition: "phase>=2&is_finalcorner_laterhalf==1&order_rate<=40",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110171": {
      alternatives: [
        {
          baseDuration: 6e4,
          condition: "is_finalcorner==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: "phase>=2&order_rate<=50&overtake_target_time>=2"
        }
      ],
      rarity: 5
    },
    "110181": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "phase==1&order>=3&order_rate<=50&is_overtake==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110191": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "near_count>=3&phase==1&corner!=0&order_rate>=40",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110201": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "phase>=2&corner==0&order<=2&straight_front_type==2",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 5e4,
          condition: "phase>=2&corner==0&order<=2",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110211": {
      alternatives: [
        {
          baseDuration: 6e4,
          condition: "activate_count_middle>=2",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            },
            {
              modifier: 250,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110221": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "remain_distance>=401&phase>=2&is_finalcorner==1&order_rate>=20&order_rate<=40",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 5e4,
          condition: "phase>=2&is_finalcorner==1&order_rate>=20&order_rate<=40",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110231": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "order_rate_in50_continue==1&phase==1&distance_rate>=50&order>=2&order_rate<=40",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110241": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "is_finalcorner==1&order_rate<=40&change_order_onetime<0",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 4e4,
          condition: "is_finalcorner==1&order_rate>=50&order_rate<=80&change_order_onetime<0",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110251": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "distance_type==4&phase>=2&is_finalcorner==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 22
            }
          ],
          precondition: "distance_rate>=50&order_rate_out40_continue==1"
        },
        {
          baseDuration: 5e4,
          condition: "phase>=2&is_finalcorner==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 22
            }
          ],
          precondition: "distance_rate>=50&order_rate_out40_continue==1"
        }
      ],
      rarity: 5
    },
    "110261": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "order<=4&phase==1&corner!=0&bashin_diff_behind<=3",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110271": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_rate>=60&slope==2&phase==1&order>=2&distance_diff_top<=10&distance_type==3",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 4e4,
          condition: "distance_rate>=60&slope==2&phase==1&order>=2&distance_diff_top<=10&distance_type!=3",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110291": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_rate>=45&distance_rate<=55&order_rate>=20&order_rate<=50&is_overtake==1&distance_type==2",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 4e4,
          condition: "distance_rate>=45&distance_rate<=55&order_rate>=20&order_rate<=50&is_overtake==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110301": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "phase==1&order>=2&order_rate<=50",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: -50,
              target: 9,
              type: 9
            },
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110311": {
      alternatives: [
        {
          baseDuration: 6e4,
          condition: "phase_firsthalf_random==1&order_rate<=30",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            },
            {
              modifier: 350,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110321": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_rate>=50&corner!=0&order_rate>=20&order_rate<=50&track_id==10005",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            },
            {
              modifier: 500,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 4e4,
          condition: "distance_rate>=50&corner!=0&order_rate>=20&order_rate<=50",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110341": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "is_last_straight_onetime==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: "phase>=2&corner!=0&order_rate>=60&is_overtake==1"
        }
      ],
      rarity: 5
    },
    "110351": {
      alternatives: [
        {
          baseDuration: 6e4,
          condition: "is_lastspurt==1&is_last_straight==1&order_rate>=40",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            },
            {
              modifier: 500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110361": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "phase>=2&is_finalcorner_laterhalf==1&is_overtake==1@phase>=2&is_finalcorner==1&corner==0&is_overtake==1",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: "phase==1&change_order_onetime>0&order_rate>=50&order_rate<=80"
        },
        {
          baseDuration: 5e4,
          condition: "phase>=2&is_finalcorner_laterhalf==1&is_overtake==1@phase>=2&is_finalcorner==1&corner==0&is_overtake==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110371": {
      alternatives: [
        {
          baseDuration: 6e4,
          condition: "change_order_up_finalcorner_after>=2&is_last_straight==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110381": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "remain_distance<=350&order_rate<=40&order_rate>=20&bashin_diff_behind<=1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            },
            {
              modifier: 3e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110391": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "slope==0@slope==2",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: "phase>=1&slope==1&order_rate>=40&order_rate<=80"
        }
      ],
      rarity: 5
    },
    "110401": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "is_finalcorner==1&corner!=0&order_rate>=30&order_rate<=70&blocked_side_continuetime>=2",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            },
            {
              modifier: 3e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110401111": {
      alternatives: [
        {
          baseDuration: 12e3,
          condition: "running_style==1&phase==0",
          effects: [
            {
              modifier: 5e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "110401211": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "running_style==1&is_last_straight==1&order==1&track_id==10006&distance_type==3",
          effects: [
            {
              modifier: 5500,
              target: 1,
              type: 27
            }
          ],
          precondition: "phase==1&bashin_diff_behind>=3&order==1"
        },
        {
          baseDuration: 24e3,
          condition: "running_style==1&is_last_straight==1&order==1",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: "phase==1&bashin_diff_behind>=3&order==1"
        }
      ],
      rarity: 6
    },
    "110411": {
      alternatives: [
        {
          baseDuration: 1e4,
          condition: "order_rate<=20&remain_distance<=401&remain_distance>=399",
          effects: [
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110451": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "is_last_straight==1&order<=4&bashin_diff_infront<=1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            },
            {
              modifier: 3e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110461": {
      alternatives: [
        {
          baseDuration: 6e4,
          condition: "distance_rate>=40&distance_rate<=50&distance_diff_rate<=10&ground_type==2",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            },
            {
              modifier: 350,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 6e4,
          condition: "distance_rate>=40&distance_rate<=50&distance_diff_rate<=10",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110481": {
      alternatives: [
        {
          baseDuration: 6e4,
          condition: "distance_rate>=40&distance_rate<=50&order_rate>=40&order_rate<=80&motivation==5",
          effects: [
            {
              modifier: 3e3,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 6e4,
          condition: "distance_rate>=40&distance_rate<=50&order_rate>=40&order_rate<=80",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110501": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "phase>=2&is_finalcorner_laterhalf==1&order_rate<=75&order_rate>=40",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110501111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==3&phase>=2&is_last_straight==1&order_rate>=20&order_rate<=60",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "110501211": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_type==3&activate_count_all>=13",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "110511": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "order>=2&order_rate<=70&remain_distance<=201&remain_distance>=199&near_count>=3",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 1500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 5e4,
          condition: "order>=2&order_rate<=70&remain_distance<=201&remain_distance>=199",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110521": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "is_finalcorner==1&corner!=0&distance_diff_top>=7",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110531": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "distance_type==1&remain_distance<=201&remain_distance>=199&order_rate>=20&order_rate<=50&change_order_up_end_after>=1",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 5e4,
          condition: "remain_distance<=201&remain_distance>=199&order_rate>=20&order_rate<=50",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110561": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "distance_rate>=50&order_rate>=40&overtake_target_time>=2",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110581": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "is_last_straight_onetime==1&order_rate<=40",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: -500,
              target: 9,
              type: 21
            },
            {
              modifier: -500,
              target: 10,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110591": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "distance_rate>=60&slope==2&phase==1&order_rate>=40&order_rate<=80&remain_distance>=500",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110601": {
      alternatives: [
        {
          baseDuration: 6e4,
          condition: "is_last_straight==1&order_rate>=40&order_rate<=70&popularity>=4",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: "is_finalcorner==1&change_order_onetime<0"
        },
        {
          baseDuration: 5e4,
          condition: "is_last_straight==1&order_rate>=40&order_rate<=70&popularity<4",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: "is_finalcorner==1&change_order_onetime<0"
        }
      ],
      rarity: 5
    },
    "110601111": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style==3&phase_random==1&order_rate>=40",
          effects: [
            {
              modifier: 750,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "110601211": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "running_style==3&phase_random==1&order_rate>=40&order_rate<=90",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "110611": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "is_last_straight==1",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: "distance_rate>=50&order_rate_out70_continue==1&temptation_count==0"
        }
      ],
      rarity: 5
    },
    "110621": {
      alternatives: [
        {
          baseDuration: 2e4,
          condition: "distance_rate>=50&corner!=0&order_rate>=40&order_rate<=80&distance_type==3",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 2e4,
          condition: "distance_rate>=50&corner!=0&order_rate>=40&order_rate<=80",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110641": {
      alternatives: [
        {
          baseDuration: 7e4,
          condition: "distance_rate>=40&corner==0&order==1&track_id==10005&is_used_skill_id==202051",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 7e4,
          condition: "distance_rate>=40&corner==0&order==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110671": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "distance_rate>=40&distance_rate<=50&order_rate>=40&order_rate<=80",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 350,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110681": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "phase>=2&corner!=0&remain_distance>=600&order<=3",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 22
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110691": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "remain_distance<=651&remain_distance>=649&order_rate<=40&order_rate>=30",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: "phase==1&blocked_side_continuetime>=2"
        }
      ],
      rarity: 5
    },
    "110701111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==1&phase_random==1&order==1",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "110701211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "activate_count_middle>=3&order==1",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "110711": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "phase>=2&is_last_straight==1&order_rate>=20&order_rate<=40&bashin_diff_behind<=1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 1500,
              target: 1,
              type: 22
            },
            {
              modifier: -300,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110741": {
      alternatives: [
        {
          baseDuration: 12e3,
          condition: "phase==1&order_rate>=40&order_rate<=80",
          effects: [
            {
              modifier: 750,
              target: 1,
              type: 9
            },
            {
              modifier: -1500,
              target: 1,
              type: 21
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 8e4,
          condition: "is_activate_other_skill_detail==1&base_stamina>=1200&phase>=2",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "110801111": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "phase_corner_random==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "110801211": {
      alternatives: [
        {
          baseDuration: 9e3,
          condition: "distance_type==3&track_id!=10005&running_style==4&phase>=2&is_finalcorner==1&corner!=0&order_rate>=40@distance_type==3&track_id==10005&running_style==4&phase>=2&corner!=0&order_rate>=40",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 3e4,
          condition: "is_activate_other_skill_detail==1&is_last_straight==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "110831": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "is_last_straight==1&track_id==10005&distance_type==3",
          effects: [
            {
              modifier: 5500,
              target: 1,
              type: 27
            }
          ],
          precondition: "distance_rate>=50&distance_rate<=51&order_rate>=40&order_rate<=80"
        },
        {
          baseDuration: 5e4,
          condition: "is_last_straight==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: "distance_rate>=50&distance_rate<=51&order_rate>=40&order_rate<=80"
        }
      ],
      rarity: 5
    },
    "1200011": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "distance_type==3&ground_type==1",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 5
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "1200021": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "distance_type==4&ground_type==1",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "1200031": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "distance_type==2&ground_type==1",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 3
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "1200041": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "distance_type==1&ground_type==1",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "1200051": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "distance_type==3&ground_type==2",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 4
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "120011": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "phase>=2&is_finalcorner==1&corner!=0&is_activate_any_skill==1",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: "track_id==10005"
        },
        {
          baseDuration: 5e4,
          condition: "phase>=2&is_finalcorner==1&corner!=0&is_activate_any_skill==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "120031": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "phase>=2&is_finalcorner_laterhalf==1&course_distance>=2400&course_distance<=2500@phase>=2&is_finalcorner==1&corner==0&course_distance>=2400&course_distance<=2500",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 1500,
              target: 1,
              type: 22
            }
          ],
          precondition: "distance_rate>=50&order_rate<=50&overtake_target_time>=2"
        },
        {
          baseDuration: 5e4,
          condition: "phase>=2&is_finalcorner_laterhalf==1@phase>=2&is_finalcorner==1&corner==0",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: "distance_rate>=50&order_rate<=50&overtake_target_time>=2"
        }
      ],
      rarity: 5
    },
    "120071": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "distance_type==3&is_finalcorner==1&is_overtake==1&order_rate>=50&is_badstart==1@distance_type==4&is_finalcorner==1&is_overtake==1&order_rate>=50&is_badstart==1",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 5e4,
          condition: "distance_type==3&is_finalcorner==1&is_overtake==1&order_rate>=50@distance_type==4&is_finalcorner==1&is_overtake==1&order_rate>=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "120131": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "distance_rate>=50&order_rate<=40",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "120601": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "phase>=2&is_finalcorner==1&order_rate>=40&distance_type==3",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 4e4,
          condition: "phase>=2&is_finalcorner==1&order_rate>=40",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "120671": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "phase_laterhalf_random==1&order_rate>=40&order_rate<=80&distance_type==3",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 5e4,
          condition: "phase_laterhalf_random==1&order_rate>=40&order_rate<=80&distance_type!=3",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "120681": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "phase<=1&change_order_onetime>0&accumulatetime>=5&order_rate<=50@phase<=1&blocked_side_continuetime>=2&accumulatetime>=5&order_rate<=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 6e4,
          condition: "is_activate_other_skill_detail==1&order<=2&distance_rate>=50&distance_type==4",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "1300011": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "motivation>=5",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 32
            },
            {
              modifier: 0,
              target: 1,
              type: 38
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "1300021": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "weather==1&ground_condition==1",
          effects: [
            {
              modifier: 8e5,
              target: 1,
              type: 32
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "1300031": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "weather==3&ground_condition==4",
          effects: [
            {
              modifier: 1e6,
              target: 1,
              type: 1
            },
            {
              modifier: 1e6,
              target: 1,
              type: 2
            },
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "1300041": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "post_number<=3",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            },
            {
              modifier: 3e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 12e3,
          condition: "is_activate_other_skill_detail==1&phase>=2",
          effects: [
            {
              modifier: 3e3,
              target: 1,
              type: 31
            },
            {
              modifier: 550,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "1300051": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "post_number>=6",
          effects: [
            {
              modifier: 1e6,
              target: 1,
              type: 1
            },
            {
              modifier: 1e6,
              target: 1,
              type: 2
            },
            {
              modifier: 1e6,
              target: 1,
              type: 3
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 12e3,
          condition: "is_activate_other_skill_detail==1&phase>=2",
          effects: [
            {
              modifier: 3e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "1300061": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "phase>=2&activate_count_all_team>=10",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            },
            {
              modifier: 750,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 18e3,
          condition: "phase>=2&activate_count_all_team>=6",
          effects: [
            {
              modifier: 3e3,
              target: 1,
              type: 31
            },
            {
              modifier: 550,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "1300071": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "phase>=2",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 22
            },
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "1400011": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "is_lastspurt==1&phase==3",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "200011": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "rotation==1",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200012": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "rotation==1",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200013": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "rotation==1",
          effects: [
            {
              modifier: -4e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200014": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "rotation==1",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 1
            },
            {
              modifier: 6e5,
              target: 1,
              type: 3
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200021": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "rotation==2",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200022": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "rotation==2",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200023": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "rotation==2",
          effects: [
            {
              modifier: -4e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200031": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10006",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200032": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10006",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200033": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10006",
          effects: [
            {
              modifier: -4e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200041": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10005",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200042": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10005",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200043": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10005",
          effects: [
            {
              modifier: -4e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200051": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10009",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200052": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10009",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200053": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10009",
          effects: [
            {
              modifier: -4e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200061": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10008",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200062": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10008",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200063": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10008",
          effects: [
            {
              modifier: -4e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200064": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10008",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 2
            },
            {
              modifier: 6e5,
              target: 1,
              type: 5
            },
            {
              modifier: 6e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200071": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10007",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200072": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10007",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200073": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10007",
          effects: [
            {
              modifier: -4e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200081": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10001",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200082": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10001",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200083": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10001",
          effects: [
            {
              modifier: -4e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200091": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10002",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200092": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10002",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200093": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10002",
          effects: [
            {
              modifier: -4e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200101": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10004",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200102": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10004",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200103": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10004",
          effects: [
            {
              modifier: -4e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200111": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10003",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200112": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10003",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200113": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10003",
          effects: [
            {
              modifier: -4e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200121": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10010",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200122": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10010",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200123": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10010",
          effects: [
            {
              modifier: -4e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200131": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "is_basis_distance==1",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200132": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "is_basis_distance==1",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200133": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "is_basis_distance==1",
          effects: [
            {
              modifier: -4e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200141": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "is_basis_distance==0",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200142": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "is_basis_distance==0",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200143": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "is_basis_distance==0",
          effects: [
            {
              modifier: -4e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200151": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "ground_condition==1",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 3
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200152": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "ground_condition==1",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 3
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200153": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "ground_condition==1",
          effects: [
            {
              modifier: -4e5,
              target: 1,
              type: 3
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200154": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "ground_condition==1",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 3
            },
            {
              modifier: 6e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200161": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "ground_condition==2@ground_condition==3@ground_condition==4",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 3
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200162": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "ground_condition==2@ground_condition==3@ground_condition==4",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 3
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200163": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "ground_condition==2@ground_condition==3@ground_condition==4",
          effects: [
            {
              modifier: -4e5,
              target: 1,
              type: 3
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200164": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "ground_condition==2@ground_condition==3@ground_condition==4",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 3
            },
            {
              modifier: 6e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200171": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "season==1@season==5",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200172": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "season==1@season==5",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200173": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "season==1@season==5",
          effects: [
            {
              modifier: -4e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200174": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "season==1@season==5",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 1
            },
            {
              modifier: 6e5,
              target: 1,
              type: 3
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200181": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "season==2",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200182": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "season==2",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200183": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "season==2",
          effects: [
            {
              modifier: -4e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200184": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "season==2",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 1
            },
            {
              modifier: 6e5,
              target: 1,
              type: 3
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200191": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "season==3",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200192": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "season==3",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200193": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "season==3",
          effects: [
            {
              modifier: -4e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200194": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "season==3",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 1
            },
            {
              modifier: 6e5,
              target: 1,
              type: 3
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200201": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "season==4",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200202": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "season==4",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200203": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "season==4",
          effects: [
            {
              modifier: -4e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200204": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "season==4",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 1
            },
            {
              modifier: 6e5,
              target: 1,
              type: 3
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200211": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "weather==1",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 4
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200212": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "weather==1",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 4
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200221": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "weather==2",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 4
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200222": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "weather==2",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 4
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200231": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "weather==3",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 4
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200232": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "weather==3",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 4
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200233": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "weather==3",
          effects: [
            {
              modifier: -4e5,
              target: 1,
              type: 4
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200241": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "weather==4",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 4
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200242": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "weather==4",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 4
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200251": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "post_number<=3",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 5
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200252": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "post_number<=3",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 5
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200253": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "post_number<=3",
          effects: [
            {
              modifier: -4e5,
              target: 1,
              type: 5
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200261": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "post_number>=6",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200262": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "post_number>=6",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200263": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "post_number>=6",
          effects: [
            {
              modifier: -4e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200271": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "running_style_count_same<=1",
          effects: [
            {
              modifier: 8e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200272": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "running_style_count_same<=1",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200281": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "running_style_count_same_rate>=40",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 3
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200282": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "running_style_count_same_rate>=40",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 3
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200283": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "running_style_count_same_rate>=40",
          effects: [
            {
              modifier: -4e5,
              target: 1,
              type: 3
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200291": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "running_style_equal_popularity_one==1",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 4
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200292": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "running_style_equal_popularity_one==1",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 4
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200301": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "popularity>=4",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200302": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "popularity>=4",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200311": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "grade==100",
          effects: [
            {
              modifier: -4e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200321": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "popularity==1",
          effects: [
            {
              modifier: -4e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200331": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "all_corner_random==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200332": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "all_corner_random==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200333": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "all_corner_random==1",
          effects: [
            {
              modifier: -2e3,
              target: 1,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200341": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "all_corner_random==1",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200342": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "all_corner_random==1",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200343": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "all_corner_random==1",
          effects: [
            {
              modifier: -2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200351": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "corner_random==1@corner_random==2@corner_random==3@corner_random==4",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200352": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "corner_random==1@corner_random==2@corner_random==3@corner_random==4",
          effects: [
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200353": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "corner_random==1@corner_random==2@corner_random==3@corner_random==4",
          effects: [
            {
              modifier: -200,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200361": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "straight_random==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200362": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "straight_random==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200371": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "straight_random==1",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200372": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "straight_random==1",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200381": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "phase==1&corner==0",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200382": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "phase==1&corner==0",
          effects: [
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200391": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "up_slope_random==1",
          effects: [
            {
              modifier: -200,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200401": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "accumulatetime>=2&is_surrounded==1",
          effects: [
            {
              modifier: -200,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200411": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "last_straight_random==1&distance_diff_rate>=75",
          effects: [
            {
              modifier: -2e3,
              target: 1,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200421": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "remain_distance==200&order==1&bashin_diff_behind>=1",
          effects: [
            {
              modifier: -2e3,
              target: 1,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200431": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "always==1",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 10
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200432": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "always==1",
          effects: [
            {
              modifier: 9e3,
              target: 1,
              type: 10
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200433": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "always==1",
          effects: [
            {
              modifier: 15e3,
              target: 1,
              type: 10
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200441": {
      alternatives: [
        {
          baseDuration: 2e4,
          condition: "phase<=1&accumulatetime>=5&blocked_front_continuetime>=1",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: 350,
              target: 1,
              type: 28
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200442": {
      alternatives: [
        {
          baseDuration: 2e4,
          condition: "phase<=1&accumulatetime>=5&blocked_front_continuetime>=1",
          effects: [
            {
              modifier: 150,
              target: 1,
              type: 9
            },
            {
              modifier: 150,
              target: 1,
              type: 28
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200451": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "phase_random==0",
          effects: [
            {
              modifier: 450,
              target: 1,
              type: 28
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200452": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "phase_random==0",
          effects: [
            {
              modifier: 350,
              target: 1,
              type: 28
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200461": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "phase==1&change_order_onetime<0",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200462": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "phase==1&change_order_onetime<0",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200471": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "phase==1&change_order_onetime>0",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200472": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "phase==1&change_order_onetime>0",
          effects: [
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200481": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "phase==1&is_surrounded==1",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200482": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "phase==1&is_surrounded==1",
          effects: [
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200491": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "infront_near_lane_time>=1&is_lastspurt==1&hp_per>=1",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            },
            {
              modifier: 250,
              target: 1,
              type: 28
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200492": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "infront_near_lane_time>=1&is_lastspurt==1&hp_per>=1",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            },
            {
              modifier: 50,
              target: 1,
              type: 28
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200501": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "phase_random==2",
          effects: [
            {
              modifier: 350,
              target: 1,
              type: 28
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200502": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "phase_random==2",
          effects: [
            {
              modifier: 250,
              target: 1,
              type: 28
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200511": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "is_lastspurt==1&phase_firsthalf_random==3",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200512": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "is_lastspurt==1&phase_firsthalf_random==3",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200521": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "accumulatetime>=2&order==1&bashin_diff_behind>=1",
          effects: [
            {
              modifier: -200,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200531": {
      alternatives: [
        {
          baseDuration: 12e3,
          condition: "running_style==1&phase==0",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200532": {
      alternatives: [
        {
          baseDuration: 12e3,
          condition: "running_style==1&phase==0",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200541": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==1&phase_random==1&order_rate<=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200542": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==1&phase_random==1&order_rate<=50",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200551": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==1&is_finalcorner_random==1&order==1",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200552": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==1&is_finalcorner_random==1&order==1",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200561": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style==2&phase_laterhalf_random==0&order_rate<=50",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200562": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style==2&phase_laterhalf_random==0&order_rate<=50",
          effects: [
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200571": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style==2&phase_random==1&order_rate<=50",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200572": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style==2&phase_random==1&order_rate<=50",
          effects: [
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200581": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "running_style==2&is_finalcorner_random==1&order_rate<=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200582": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "running_style==2&is_finalcorner_random==1&order_rate<=50",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200591": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "running_style==3&phase_random==1&order_rate>=40",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200592": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "running_style==3&phase_random==1&order_rate>=40",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200601": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "running_style==3&phase_firsthalf_random==2&order_rate>=40",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200602": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "running_style==3&phase_firsthalf_random==2&order_rate>=40",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200611": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==3&is_finalcorner==1&corner!=0&is_behind_in==1&change_order_onetime<0",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200612": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==3&is_finalcorner==1&corner!=0&is_behind_in==1&change_order_onetime<0",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200621": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style==4&phase_random==1&distance_diff_rate>=75",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200622": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style==4&phase_random==1&distance_diff_rate>=75",
          effects: [
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200631": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==4&phase_firsthalf_random==3&is_lastspurt==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: "phase==2&distance_diff_rate>=50"
        }
      ],
      rarity: 2
    },
    "200632": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==4&phase_firsthalf_random==3&is_lastspurt==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: "phase==2&distance_diff_rate>=50"
        }
      ],
      rarity: 1
    },
    "200641": {
      alternatives: [
        {
          baseDuration: 9e3,
          condition: "running_style==4&is_lastspurt==1&corner==0",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200642": {
      alternatives: [
        {
          baseDuration: 9e3,
          condition: "running_style==4&is_lastspurt==1&corner==0",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200651": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==1&phase_random==2",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200652": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==1&phase_random==2",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200662": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==1&phase_random==1&order_rate>50",
          effects: [
            {
              modifier: 150,
              target: 1,
              type: 9
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200671": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==1&phase_random==2&order_rate>50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200672": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==1&phase_random==2&order_rate>50",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            },
            {
              modifier: 500,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200681": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==2&phase_laterhalf_random==0&order_rate<=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200682": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==2&phase_laterhalf_random==0&order_rate<=50",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200691": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==2&phase_laterhalf_random==0&order_rate>50",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: -2e3,
              target: 9,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200692": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==2&phase_laterhalf_random==0&order_rate>50",
          effects: [
            {
              modifier: 150,
              target: 1,
              type: 9
            },
            {
              modifier: -500,
              target: 9,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200701": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==2&phase_random==2&order_rate>50",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200702": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==2&phase_random==2&order_rate>50",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200711": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "distance_type==3&phase_random==1&order<=3",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200712": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "distance_type==3&phase_random==1&order<=3",
          effects: [
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200721": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==3&phase_random==1&order_rate<=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200722": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==3&phase_random==1&order_rate<=50",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200731": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==3&is_finalcorner==1&overtake_target_time>=2",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200732": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==3&is_finalcorner==1&overtake_target_time>=2",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            },
            {
              modifier: 500,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200741": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "distance_type==4&phase_random==1",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200742": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "distance_type==4&phase_random==1",
          effects: [
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200751": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==4&is_finalcorner==1&corner!=0&lane_type==0",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200752": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==4&is_finalcorner==1&corner!=0&lane_type==0",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200761": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "distance_type==4&hp_per<=30",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200762": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "distance_type==4&hp_per<=30",
          effects: [
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200771": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "phase==1&order_rate<=50&temptation_opponent_count_behind>=1",
          effects: [
            {
              modifier: -100,
              target: 20,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200772": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "phase==1&order_rate<=50&temptation_opponent_count_behind>=1",
          effects: [
            {
              modifier: -300,
              target: 20,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200781": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "phase==1&order_rate>50&temptation_opponent_count_infront>=1",
          effects: [
            {
              modifier: -100,
              target: 19,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200791": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style_temptation_opponent_count_nige>=1&is_temptation==0",
          effects: [
            {
              modifier: 5e4,
              target: 21,
              type: 13
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200801": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style_temptation_opponent_count_senko>=1&is_temptation==0",
          effects: [
            {
              modifier: 5e4,
              target: 21,
              type: 13
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200811": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style_temptation_opponent_count_sashi>=1&is_temptation==0",
          effects: [
            {
              modifier: 5e4,
              target: 21,
              type: 13
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200821": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style_temptation_opponent_count_oikomi>=1&is_temptation==0",
          effects: [
            {
              modifier: 5e4,
              target: 21,
              type: 13
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200831": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style_count_nige_otherself>=1&phase_random==0&accumulatetime>=5",
          effects: [
            {
              modifier: -100,
              target: 18,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200841": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style_count_nige_otherself>=1&phase_random==1",
          effects: [
            {
              modifier: -100,
              target: 18,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200851": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style_count_nige_otherself>=1&phase_random==2",
          effects: [
            {
              modifier: -1500,
              target: 18,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200861": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style_count_senko_otherself>=1&phase_random==0&accumulatetime>=5",
          effects: [
            {
              modifier: -100,
              target: 18,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200871": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style_count_senko_otherself>=1&phase_random==1",
          effects: [
            {
              modifier: -100,
              target: 18,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200881": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style_count_senko_otherself>=1&phase_random==2",
          effects: [
            {
              modifier: -1500,
              target: 18,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200891": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style_count_sashi_otherself>=1&phase_random==0&accumulatetime>=5",
          effects: [
            {
              modifier: -100,
              target: 18,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200901": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style_count_sashi_otherself>=1&phase_random==1",
          effects: [
            {
              modifier: -100,
              target: 18,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200911": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style_count_sashi_otherself>=1&phase_random==2",
          effects: [
            {
              modifier: -1500,
              target: 18,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200921": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style_count_oikomi_otherself>=1&phase_random==0&accumulatetime>=5",
          effects: [
            {
              modifier: -100,
              target: 18,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200931": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style_count_oikomi_otherself>=1&phase_random==1",
          effects: [
            {
              modifier: -100,
              target: 18,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200941": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style_count_oikomi_otherself>=1&phase_random==2",
          effects: [
            {
              modifier: -1500,
              target: 18,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200951": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10101",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200952": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10101",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200953": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10101",
          effects: [
            {
              modifier: -4e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200961": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==1&straight_random==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200962": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==1&straight_random==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200963": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==1&straight_random==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200971": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==1&all_corner_random==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200972": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==1&all_corner_random==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200973": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==1&all_corner_random==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200981": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==1&phase==1&bashin_diff_behind>=3&order==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200982": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==1&phase==1&bashin_diff_behind>=3&order==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "200991": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==1&phase_laterhalf_random==1&order>=2&order_rate<=50",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "200992": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==1&phase_laterhalf_random==1&order>=2&order_rate<=50",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201001": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_type==1&phase_random==1",
          effects: [
            {
              modifier: 350,
              target: 1,
              type: 28
            },
            {
              modifier: 3e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201002": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_type==1&phase_random==1",
          effects: [
            {
              modifier: 250,
              target: 1,
              type: 28
            },
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201011": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==1&phase_random==0&order_rate<=50&accumulatetime>=5",
          effects: [
            {
              modifier: -2500,
              target: 10,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201012": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==1&phase_random==0&order_rate<=50&accumulatetime>=5",
          effects: [
            {
              modifier: -2e3,
              target: 10,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201021": {
      alternatives: [
        {
          baseDuration: 12e3,
          condition: "distance_type==1&phase_random==0&order_rate>50&accumulatetime>=5",
          effects: [
            {
              modifier: -300,
              target: 9,
              type: 9
            },
            {
              modifier: -2e3,
              target: 9,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201022": {
      alternatives: [
        {
          baseDuration: 12e3,
          condition: "distance_type==1&phase_random==0&order_rate>50&accumulatetime>=5",
          effects: [
            {
              modifier: -100,
              target: 9,
              type: 9
            },
            {
              modifier: -500,
              target: 9,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201031": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==2&straight_random==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201032": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==2&straight_random==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201041": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==2&all_corner_random==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201042": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==2&all_corner_random==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201043": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==2&all_corner_random==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201051": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==2&phase_random==1&order_rate<=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201052": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==2&phase_random==1&order_rate<=50",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201061": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==2&distance_rate>=50&change_order_onetime<0",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201062": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==2&distance_rate>=50&change_order_onetime<0",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201071": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==2&is_overtake==1&accumulatetime>=5",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201072": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==2&is_overtake==1&accumulatetime>=5",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201081": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==2&phase_random==1&order<=3",
          effects: [
            {
              modifier: -2e3,
              target: 10,
              type: 21
            },
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201082": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==2&phase_random==1&order<=3",
          effects: [
            {
              modifier: -1500,
              target: 10,
              type: 21
            },
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201091": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==2&phase_random==0&order_rate>50&accumulatetime>=3",
          effects: [
            {
              modifier: -3e3,
              target: 9,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201092": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==2&phase_random==0&order_rate>50&accumulatetime>=3",
          effects: [
            {
              modifier: -1e3,
              target: 9,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201101": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==3&straight_random==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201102": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==3&straight_random==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201103": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==3&straight_random==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==3&all_corner_random==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201112": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==3&all_corner_random==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201113": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==3&all_corner_random==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201121": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==3&phase_random==0",
          effects: [
            {
              modifier: 15e4,
              target: 1,
              type: 8
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201122": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==3&phase_random==0",
          effects: [
            {
              modifier: 1e5,
              target: 1,
              type: 8
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201131": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_type==3&phase_random==1",
          effects: [
            {
              modifier: 350,
              target: 1,
              type: 28
            },
            {
              modifier: 3e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201132": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "distance_type==3&phase_random==1",
          effects: [
            {
              modifier: 250,
              target: 1,
              type: 28
            },
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201141": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "distance_type==3&is_move_lane==1&accumulatetime>=10@distance_type==3&is_move_lane==2&accumulatetime>=10",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201142": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "distance_type==3&is_move_lane==1&accumulatetime>=10@distance_type==3&is_move_lane==2&accumulatetime>=10",
          effects: [
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201151": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==3&phase_random==2&order_rate>50",
          effects: [
            {
              modifier: -2500,
              target: 9,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201152": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==3&phase_random==2&order_rate>50",
          effects: [
            {
              modifier: -1500,
              target: 9,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201161": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "distance_type==3&phase==1&blocked_front_continuetime>=1",
          effects: [
            {
              modifier: -300,
              target: 9,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201162": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "distance_type==3&phase==1&blocked_front_continuetime>=1",
          effects: [
            {
              modifier: -100,
              target: 9,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201171": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==4&straight_random==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201172": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==4&straight_random==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201173": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==4&straight_random==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201181": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==4&all_corner_random==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201182": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==4&all_corner_random==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201191": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==4&phase_random==1&bashin_diff_behind>=1&order==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201192": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==4&phase_random==1&bashin_diff_behind>=1&order==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201201": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "distance_type==4&is_overtake==1&accumulatetime>=5",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201202": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "distance_type==4&is_overtake==1&accumulatetime>=5",
          effects: [
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==4&phase==2&change_order_onetime<0",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201212": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==4&phase==2&change_order_onetime<0",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            },
            {
              modifier: 500,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201221": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "distance_type==4&phase_random==1&order>=5",
          effects: [
            {
              modifier: -100,
              target: 9,
              type: 9
            },
            {
              modifier: 350,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201222": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "distance_type==4&phase_random==1&order>=5",
          effects: [
            {
              modifier: -50,
              target: 9,
              type: 9
            },
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201231": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==4&phase_random==2",
          effects: [
            {
              modifier: -1e5,
              target: 9,
              type: 8
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201232": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==4&phase_random==2",
          effects: [
            {
              modifier: -5e4,
              target: 9,
              type: 8
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201241": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==1&straight_random==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201242": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==1&straight_random==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201251": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==1&all_corner_random==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201252": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==1&all_corner_random==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201253": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==1&all_corner_random==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201261": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==1&phase==0&blocked_front_continuetime>=1@running_style==1&phase==0&blocked_side_continuetime>=1",
          effects: [
            {
              modifier: 350,
              target: 1,
              type: 28
            },
            {
              modifier: 5e3,
              target: 1,
              type: 35
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201262": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==1&phase==0&blocked_front_continuetime>=1@running_style==1&phase==0&blocked_side_continuetime>=1",
          effects: [
            {
              modifier: 250,
              target: 1,
              type: 28
            },
            {
              modifier: 5e3,
              target: 1,
              type: 35
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201271": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==1&phase<=1&change_order_onetime>0&accumulatetime>=5@running_style==1&phase<=1&blocked_side_continuetime>=2&accumulatetime>=5",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201272": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==1&phase<=1&change_order_onetime>0&accumulatetime>=5@running_style==1&phase<=1&blocked_side_continuetime>=2&accumulatetime>=5",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201281": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style==1&slope==1&accumulatetime>=10",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201282": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style==1&slope==1&accumulatetime>=10",
          effects: [
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201291": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==1&phase_random==2",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            },
            {
              modifier: -200,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201292": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==1&phase_random==2",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            },
            {
              modifier: -200,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201302": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==1&phase_random==0&order>=2&accumulatetime>=5",
          effects: [
            {
              modifier: -1e3,
              target: 9,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201311": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==2&straight_random==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201312": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==2&straight_random==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201321": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==2&all_corner_random==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201322": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==2&all_corner_random==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201331": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==2&is_move_lane==1@running_style==2&is_move_lane==2",
          effects: [
            {
              modifier: 3e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201332": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==2&is_move_lane==1@running_style==2&is_move_lane==2",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201341": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==2&down_slope_random==1",
          effects: [
            {
              modifier: 3e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201342": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==2&down_slope_random==1",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201351": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style==2&phase_random==1",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201352": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style==2&phase_random==1",
          effects: [
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201361": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==2&phase_random==1&order_rate>40",
          effects: [
            {
              modifier: 3e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201362": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==2&phase_random==1&order_rate>40",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201371": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==2&phase_random==2&order_rate<=50",
          effects: [
            {
              modifier: -5e4,
              target: 10,
              type: 8
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201372": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==2&phase_random==2&order_rate<=50",
          effects: [
            {
              modifier: -3e4,
              target: 10,
              type: 8
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201381": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==3&straight_random==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201382": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==3&straight_random==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201383": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==3&straight_random==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201391": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==3&all_corner_random==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201392": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==3&all_corner_random==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201393": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==3&all_corner_random==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201401": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "running_style==3&is_overtake==1&accumulatetime>=5",
          effects: [
            {
              modifier: 3e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201402": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "running_style==3&is_overtake==1&accumulatetime>=5",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201411": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "running_style==3&up_slope_random==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201412": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "running_style==3&up_slope_random==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201421": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style==3&phase_random==1&order_rate>=40",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201422": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style==3&phase_random==1&order_rate>=40",
          effects: [
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201431": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==3&phase_random==1",
          effects: [
            {
              modifier: 15e4,
              target: 1,
              type: 8
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201432": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==3&phase_random==1",
          effects: [
            {
              modifier: 5e4,
              target: 1,
              type: 8
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201441": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style==3&phase_random==2&order_rate>50",
          effects: [
            {
              modifier: -300,
              target: 4,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201442": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style==3&phase_random==2&order_rate>50",
          effects: [
            {
              modifier: -100,
              target: 4,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201451": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==4&straight_random==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201452": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==4&straight_random==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201453": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==4&straight_random==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201461": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==4&all_corner_random==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201462": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==4&all_corner_random==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201463": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==4&all_corner_random==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201471": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==4&is_move_lane==1@running_style==4&is_move_lane==2",
          effects: [
            {
              modifier: 1e5,
              target: 1,
              type: 8
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201472": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==4&is_move_lane==1@running_style==4&is_move_lane==2",
          effects: [
            {
              modifier: 5e4,
              target: 1,
              type: 8
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201481": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style==4&slope==2&accumulatetime>=10",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201482": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style==4&slope==2&accumulatetime>=10",
          effects: [
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201491": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style==4&infront_near_lane_time>=1&accumulatetime>=10",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201492": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style==4&infront_near_lane_time>=1&accumulatetime>=10",
          effects: [
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201501": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==4&phase_random==2&order_rate>50",
          effects: [
            {
              modifier: 15e4,
              target: 1,
              type: 8
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201502": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==4&phase_random==2&order_rate>50",
          effects: [
            {
              modifier: 5e4,
              target: 1,
              type: 8
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201511": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==4&phase_random==2&order>=2",
          effects: [
            {
              modifier: -2500,
              target: 4,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201512": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "running_style==4&phase_random==2&order>=2",
          effects: [
            {
              modifier: -1500,
              target: 4,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201521": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "running_style==1",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 5
            },
            {
              modifier: 1e5,
              target: 1,
              type: 8
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201522": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "running_style==1",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 5
            },
            {
              modifier: 5e4,
              target: 1,
              type: 8
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201531": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "running_style==2",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 5
            },
            {
              modifier: 1e5,
              target: 1,
              type: 8
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201532": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "running_style==2",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 5
            },
            {
              modifier: 5e4,
              target: 1,
              type: 8
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201541": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "running_style==3",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 5
            },
            {
              modifier: 1e5,
              target: 1,
              type: 8
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201542": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "running_style==3",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 5
            },
            {
              modifier: 5e4,
              target: 1,
              type: 8
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201551": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "running_style==4",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 5
            },
            {
              modifier: 1e5,
              target: 1,
              type: 8
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201552": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "running_style==4",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 5
            },
            {
              modifier: 5e4,
              target: 1,
              type: 8
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201561": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "random_lot==50&post_number==7",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 1
            },
            {
              modifier: 6e5,
              target: 1,
              type: 2
            },
            {
              modifier: 6e5,
              target: 1,
              type: 3
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201562": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "random_lot==50&post_number==7",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 1
            },
            {
              modifier: 4e5,
              target: 1,
              type: 2
            },
            {
              modifier: 4e5,
              target: 1,
              type: 3
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201571": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "remain_distance<=778&remain_distance>=776",
          effects: [
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201581": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "up_slope_random==1",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201591": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "near_count>=3&accumulatetime>=5",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201592": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "near_count>=3&accumulatetime>=5",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201601": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "activate_count_start>=3",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201602": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "activate_count_start>=3",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201611": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "activate_count_middle>=3",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201612": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "activate_count_middle>=3",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201621": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "activate_count_end_after>=3",
          effects: [
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201631": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "same_skill_horse_count>=5",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201641": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "same_skill_horse_count==1",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201651": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "infront_near_lane_time>=3&accumulatetime>=10",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201652": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "infront_near_lane_time>=3&accumulatetime>=10",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201661": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "behind_near_lane_time>=3&accumulatetime>=10",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201662": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "behind_near_lane_time>=3&accumulatetime>=10",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201671": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "ground_type==2&phase==1&blocked_side_continuetime>=2",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201672": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "ground_type==2&phase==1&blocked_side_continuetime>=2",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201681": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "ground_type==2&phase_random==2",
          effects: [
            {
              modifier: 350,
              target: 1,
              type: 28
            },
            {
              modifier: 3e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201682": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "ground_type==2&phase_random==2",
          effects: [
            {
              modifier: 250,
              target: 1,
              type: 28
            },
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201691": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style==3&phase_laterhalf_random==0&order_rate>=40",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201692": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style==3&phase_laterhalf_random==0&order_rate>=40",
          effects: [
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201701": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==3&is_last_straight==1&order_rate>=20&order_rate<=60&phase>=2",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201702": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==3&is_last_straight==1&order_rate>=20&order_rate<=60&phase>=2",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201801": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "ground_condition==1",
          effects: [
            {
              modifier: -4e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "201901": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "running_style==2&phase_firsthalf_random==2&order_rate<=50",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "201902": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "running_style==2&phase_firsthalf_random==2&order_rate<=50",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202001": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "ground_type==2&phase_random==1&order_rate>=50",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202002": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "ground_type==2&phase_random==1&order_rate>=50",
          effects: [
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202011": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==4&phase_laterhalf_random==1&order_rate<=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202012": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==4&phase_laterhalf_random==1&order_rate<=50",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202021": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "running_style==4&phase_random==1&order_rate>=50",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202022": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "running_style==4&phase_random==1&order_rate>=50",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202031": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "distance_rate_after_random==50",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            },
            {
              modifier: -1e4,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202032": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "distance_rate_after_random==50",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            },
            {
              modifier: -1e4,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202041": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==1&phase_laterhalf_random==1&order_rate<=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202042": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==1&phase_laterhalf_random==1&order_rate<=50",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202051": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "running_style==1",
          effects: [
            {
              modifier: 0,
              target: 1,
              type: 6
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202061": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==4&is_finalcorner_random==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202071": {
      alternatives: [
        {
          baseDuration: 12e3,
          condition: "distance_type==4&phase_firsthalf_random==1&order_rate>=40&order_rate<=80",
          effects: [
            {
              modifier: 750,
              target: 1,
              type: 9
            },
            {
              modifier: -1500,
              target: 1,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202072": {
      alternatives: [
        {
          baseDuration: 12e3,
          condition: "distance_type==4&phase_firsthalf_random==1&order_rate>=40&order_rate<=80",
          effects: [
            {
              modifier: 350,
              target: 1,
              type: 9
            },
            {
              modifier: -1500,
              target: 1,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202081": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "distance_type==3&phase_firsthalf_random==2&order_rate>=40",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202082": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "distance_type==3&phase_firsthalf_random==2&order_rate>=40",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202091": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==3&phase==1&order_rate<=80&order_rate>=30&blocked_side_continuetime>=2",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 350,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202092": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==3&phase==1&order_rate<=80&order_rate>=30&blocked_side_continuetime>=2",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            },
            {
              modifier: 50,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202101": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==3&phase_random==1&order_rate>=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202102": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==3&phase_random==1&order_rate>=50",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202111": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "distance_type==2&is_finalcorner_random==1&order_rate>=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202112": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "distance_type==2&is_finalcorner_random==1&order_rate>=50",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202121": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "running_style==3&distance_rate_after_random==50&order_rate>=30&order_rate<=80",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202122": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "running_style==3&distance_rate_after_random==50&order_rate>=30&order_rate<=80",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            },
            {
              modifier: 500,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202131": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "distance_type==3&phase_random==1&order<=3",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: -1500,
              target: 10,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202132": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "distance_type==3&phase_random==1&order<=3",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            },
            {
              modifier: -350,
              target: 10,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202141": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "always==1",
          effects: [
            {
              modifier: 850,
              target: 1,
              type: 14
            },
            {
              modifier: -4e5,
              target: 1,
              type: 5
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202151": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "running_style==3&phase_random==1",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            },
            {
              modifier: -200,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202152": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "running_style==3&phase_random==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            },
            {
              modifier: -200,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202161": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "always==1",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 5
            },
            {
              modifier: -3e4,
              target: 1,
              type: 29
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202171": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "down_slope_random==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202172": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "down_slope_random==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202181": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "always==1",
          effects: [
            {
              modifier: -4e5,
              target: 1,
              type: 4
            },
            {
              modifier: -4e5,
              target: 1,
              type: 5
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202191": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "is_badstart==0&running_style==2&distance_type==4&phase_firsthalf_random==1",
          effects: [
            {
              modifier: 750,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202192": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "is_badstart==0&running_style==2&distance_type==4&phase_firsthalf_random==1",
          effects: [
            {
              modifier: 350,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202201": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10103",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202202": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10103",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202203": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10103",
          effects: [
            {
              modifier: -4e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202211": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10104",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202212": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10104",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202213": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10104",
          effects: [
            {
              modifier: -4e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202221": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10105",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202222": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10105",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202223": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10105",
          effects: [
            {
              modifier: -4e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202231": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "time==4",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 5
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202232": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "time==4",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 5
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202233": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "time==4",
          effects: [
            {
              modifier: -4e5,
              target: 1,
              type: 5
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202241": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10001@track_id==10002@track_id==10004@track_id==10010@track_id==10103@track_id==10104",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 5
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202242": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10001@track_id==10002@track_id==10004@track_id==10010@track_id==10103@track_id==10104",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 5
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202243": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10001@track_id==10002@track_id==10004@track_id==10010@track_id==10103@track_id==10104",
          effects: [
            {
              modifier: -4e5,
              target: 1,
              type: 5
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202251": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "is_dirtgrade==1",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202252": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "is_dirtgrade==1",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202253": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "is_dirtgrade==1",
          effects: [
            {
              modifier: -4e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202261": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "ground_type==2&phase_laterhalf_random==1&order_rate<=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202262": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "ground_type==2&phase_laterhalf_random==1&order_rate<=50",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202271": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "ground_type==2&phase_random==1&order_rate>=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202272": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "ground_type==2&phase_random==1&order_rate>=50",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202281": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "ground_type==2&phase_random==3&order_rate<=50&is_lastspurt==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202282": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "ground_type==2&phase_random==3&order_rate<=50&is_lastspurt==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202291": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "ground_type==2&order_rate>=50&activate_count_heal>=1&distance_rate<=42&phase==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202292": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "ground_type==2&order_rate>=50&activate_count_heal>=1&distance_rate<=42&phase==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202301": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "ground_type==2&accumulatetime>=5&infront_near_lane_time>=3",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202302": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "ground_type==2&accumulatetime>=5&infront_near_lane_time>=3",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202303": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "ground_type==2&accumulatetime>=5&infront_near_lane_time>=3",
          effects: [
            {
              modifier: -2e3,
              target: 1,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202311": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "ground_type==2&phase_random==2&order_rate<=50",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202312": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "ground_type==2&phase_random==2&order_rate<=50",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202321": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "ground_type==2&phase_random==2&order_rate>=50",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202322": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "ground_type==2&phase_random==2&order_rate>=50",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202331": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "ground_type==2&base_power>=1200",
          effects: [
            {
              modifier: 8e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        },
        {
          baseDuration: -1,
          condition: "ground_type==2&base_power>=1000&base_power<1200",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202332": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "ground_type==2&base_power>=1200",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        },
        {
          baseDuration: -1,
          condition: "ground_type==2&base_power>=1000&base_power<1200",
          effects: [
            {
              modifier: 2e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202341": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "ground_type==2&ground_condition==3@ground_type==2&ground_condition==4",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 1
            },
            {
              modifier: 6e5,
              target: 1,
              type: 3
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202342": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "ground_type==2&ground_condition==3@ground_type==2&ground_condition==4",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202343": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "ground_type==2&ground_condition==3@ground_type==2&ground_condition==4",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202344": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "ground_type==2&ground_condition==3@ground_type==2&ground_condition==4",
          effects: [
            {
              modifier: -4e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202351": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "ground_type==2&accumulatetime>=10&phase==0&order<=1&bashin_diff_behind<=1",
          effects: [
            {
              modifier: -2500,
              target: 10,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202352": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "ground_type==2&accumulatetime>=10&phase==0&order<=1&bashin_diff_behind<=1",
          effects: [
            {
              modifier: -1500,
              target: 10,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202361": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "ground_type==2&distance_rate>=50&is_other_character_activate_advantage_skill==9",
          effects: [
            {
              modifier: -2500,
              target: 23,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202362": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "ground_type==2&distance_rate>=50&is_other_character_activate_advantage_skill==9",
          effects: [
            {
              modifier: -1500,
              target: 23,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202371": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "phase_random==1&running_style==2",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202372": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "phase_random==1&running_style==2",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202381": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "phase_random==1&running_style==4&order_rate>=75",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 350,
              target: 1,
              type: 28
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202382": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "phase_random==1&running_style==4&order_rate>=75",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            },
            {
              modifier: 150,
              target: 1,
              type: 28
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202391": {
      alternatives: [
        {
          baseDuration: 27e3,
          condition: "phase_firsthalf_random==1&running_style==1",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            },
            {
              modifier: -400,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202392": {
      alternatives: [
        {
          baseDuration: 27e3,
          condition: "phase_firsthalf_random==1&running_style==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            },
            {
              modifier: -400,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202401": {
      alternatives: [
        {
          baseDuration: 2e4,
          condition: "distance_type==1&phase>=2&order_rate>=50&is_overtake==1@distance_type==2&phase>=2&order_rate>=50&is_overtake==1",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202402": {
      alternatives: [
        {
          baseDuration: 2e4,
          condition: "distance_type==1&phase>=2&order_rate>=50&is_overtake==1@distance_type==2&phase>=2&order_rate>=50&is_overtake==1",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202411": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "running_style==2&order>=2&distance_diff_top<=5&distance_rate>=60&phase==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202412": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "running_style==2&order>=2&distance_diff_top<=5&distance_rate>=60&phase==1",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202421": {
      alternatives: [
        {
          baseDuration: 15e3,
          condition: "distance_type==4&running_style==3&is_lastspurt==1&order_rate>=40",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            },
            {
              modifier: -200,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202422": {
      alternatives: [
        {
          baseDuration: 15e3,
          condition: "distance_type==4&running_style==3&is_lastspurt==1&order_rate>=40",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            },
            {
              modifier: -200,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202431": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==3&running_style==2&phase_laterhalf_random==1&distance_diff_top<=10",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            },
            {
              modifier: 3e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202432": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==3&running_style==2&phase_laterhalf_random==1&distance_diff_top<=10",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202441": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "popularity<=3&random_lot==30",
          effects: [
            {
              modifier: 8e5,
              target: 1,
              type: 1
            },
            {
              modifier: 8e5,
              target: 1,
              type: 3
            },
            {
              modifier: 8e5,
              target: 1,
              type: 4
            }
          ],
          precondition: ""
        },
        {
          baseDuration: -1,
          condition: "popularity>=4&random_lot==60",
          effects: [
            {
              modifier: 8e5,
              target: 1,
              type: 1
            },
            {
              modifier: 8e5,
              target: 1,
              type: 3
            },
            {
              modifier: 8e5,
              target: 1,
              type: 4
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202442": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "popularity<=3&random_lot==15",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 1
            },
            {
              modifier: 4e5,
              target: 1,
              type: 3
            },
            {
              modifier: 4e5,
              target: 1,
              type: 4
            }
          ],
          precondition: ""
        },
        {
          baseDuration: -1,
          condition: "popularity>=4&random_lot==30",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 1
            },
            {
              modifier: 4e5,
              target: 1,
              type: 3
            },
            {
              modifier: 4e5,
              target: 1,
              type: 4
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202451": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "running_style==3&is_last_straight==1&order>=2&distance_diff_top<=10",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202452": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "running_style==3&is_last_straight==1&order>=2&distance_diff_top<=10",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202461": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "running_style==1&is_last_straight==1&order==1&bashin_diff_behind<=1",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202462": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "running_style==1&is_last_straight==1&order==1&bashin_diff_behind<=1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202471": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "running_style==2&distance_rate>=50&is_overtake==1@running_style==3&distance_rate>=50&is_overtake==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202472": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "running_style==2&distance_rate>=50&is_overtake==1@running_style==3&distance_rate>=50&is_overtake==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202481": {
      alternatives: [
        {
          baseDuration: 12e3,
          condition: "distance_type==4&running_style==2&phase==2",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: "distance_diff_top<=10&distance_rate>=60&phase==1"
        }
      ],
      rarity: 2
    },
    "202482": {
      alternatives: [
        {
          baseDuration: 12e3,
          condition: "distance_type==4&running_style==2&phase==2",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: "distance_diff_top<=10&distance_rate>=60&phase==1"
        }
      ],
      rarity: 1
    },
    "202491": {
      alternatives: [
        {
          baseDuration: 12e3,
          condition: "running_style==4&phase_firsthalf_random==2",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: "distance_rate>=66&order_rate_out50_continue==1&temptation_count==0"
        }
      ],
      rarity: 2
    },
    "202492": {
      alternatives: [
        {
          baseDuration: 12e3,
          condition: "running_style==4&phase_firsthalf_random==2",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: "distance_rate>=66&order_rate_out50_continue==1&temptation_count==0"
        }
      ],
      rarity: 1
    },
    "202501": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==2&phase_laterhalf_random==1&order_rate<=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202502": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==2&phase_laterhalf_random==1&order_rate<=50",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202511": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "always==1",
          effects: [
            {
              modifier: 1e5,
              target: 1,
              type: 29
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202521": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==3&corner_random==3&order_rate>=50@distance_type==4&corner_random==3&order_rate>=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202522": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==3&corner_random==3&order_rate>=50@distance_type==4&corner_random==3&order_rate>=50",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202531": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==2&phase_random==1@distance_type==3&phase_random==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202532": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==2&phase_random==1@distance_type==3&phase_random==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202541": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "running_style==3&order_rate>=40&is_finalcorner_random==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: -1500,
              target: 9,
              type: 21
            },
            {
              modifier: -1500,
              target: 10,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202542": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "running_style==3&order_rate>=40&is_finalcorner_random==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            },
            {
              modifier: -350,
              target: 9,
              type: 21
            },
            {
              modifier: -350,
              target: 10,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202551": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_rate_after_random==50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 22
            },
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202552": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_rate_after_random==50",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 22
            },
            {
              modifier: 35,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202561": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==4&phase_laterhalf_random==1&order_rate>=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202562": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==4&phase_laterhalf_random==1&order_rate>=50",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202571": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "distance_type==1&phase_random==2",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202581": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==4&phase_random==1",
          effects: [
            {
              modifier: 550,
              target: 1,
              type: 9
            },
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202582": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==4&phase_random==1",
          effects: [
            {
              modifier: 150,
              target: 1,
              type: 9
            },
            {
              modifier: 500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202591": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==4&running_style==3&phase_firsthalf_random==2&lastspurt==2",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202592": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==4&running_style==3&phase_firsthalf_random==2&lastspurt==2",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202601": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==3&activate_count_all>=13",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202602": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==3&activate_count_all>=13",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202612": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "running_style==3&phase_laterhalf_random==0&order_rate>=40",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202621": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "running_style==3&phase_laterhalf_random==1&order_rate>=40",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202622": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "running_style==3&phase_laterhalf_random==1&order_rate>=40",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202641": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "running_style==3&phase_random==1&order_rate>=40&order_rate<=90",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202642": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "running_style==3&phase_random==1&order_rate>=40&order_rate<=90",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202651": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "base_speed>=1000&base_power>=1000&distance_type==2@base_speed>=1000&base_power>=1000&distance_type==3",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 1
            },
            {
              modifier: 6e5,
              target: 1,
              type: 3
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202652": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "base_speed>=1000&base_power>=1000&distance_type==2@base_speed>=1000&base_power>=1000&distance_type==3",
          effects: [
            {
              modifier: 2e5,
              target: 1,
              type: 1
            },
            {
              modifier: 2e5,
              target: 1,
              type: 3
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202661": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==3&phase_firsthalf_random==2&order_rate>=30&order_rate<=80@distance_type==4&phase_firsthalf_random==2&order_rate>=30&order_rate<=80",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202662": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==3&phase_firsthalf_random==2&order_rate>=30&order_rate<=80@distance_type==4&phase_firsthalf_random==2&order_rate>=30&order_rate<=80",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202671": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "distance_type==2&phase_firsthalf_random==2&order_rate<=50",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202672": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "distance_type==2&phase_firsthalf_random==2&order_rate<=50",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202681": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==4&phase_random==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            },
            {
              modifier: 350,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202682": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==4&phase_random==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            },
            {
              modifier: 50,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202691": {
      alternatives: [
        {
          baseDuration: 15e3,
          condition: "distance_type==3&phase==0",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202692": {
      alternatives: [
        {
          baseDuration: 15e3,
          condition: "distance_type==3&phase==0",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202701": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "running_style==2&distance_type==3&base_speed>=1200&base_wiz>=1200",
          effects: [
            {
              modifier: 8e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        },
        {
          baseDuration: -1,
          condition: "running_style==2&distance_type==3&base_speed>=1200&base_wiz<1200",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202702": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "running_style==2&distance_type==3&base_speed>=1200&base_wiz>=1200",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        },
        {
          baseDuration: -1,
          condition: "running_style==2&distance_type==3&base_speed>=1200&base_wiz<1200",
          effects: [
            {
              modifier: 2e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202711": {
      alternatives: [
        {
          baseDuration: 9e3,
          condition: "running_style==2&phase>=2&is_finalcorner==1&corner!=0&remain_distance>=600&order_rate<=70@running_style==3&phase>=2&is_finalcorner==1&corner!=0&remain_distance>=600&order_rate<=70",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202712": {
      alternatives: [
        {
          baseDuration: 9e3,
          condition: "running_style==2&phase>=2&is_finalcorner==1&corner!=0&remain_distance>=600&order_rate<=70@running_style==3&phase>=2&is_finalcorner==1&corner!=0&remain_distance>=600&order_rate<=70",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202721": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "phase_corner_random==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202722": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "phase_corner_random==1",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202731": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10201",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202732": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10201",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202733": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10201",
          effects: [
            {
              modifier: -4e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202734": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10201",
          effects: [
            {
              modifier: 6e5,
              target: 1,
              type: 2
            },
            {
              modifier: 6e5,
              target: 1,
              type: 5
            },
            {
              modifier: 6e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202741": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==2&corner_random==3&order_rate<=50@distance_type==3&corner_random==3&order_rate<=50",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202742": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==2&corner_random==3&order_rate<=50@distance_type==3&corner_random==3&order_rate<=50",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202751": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==1&phase_laterhalf_random==1&order_rate>=40",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202752": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==1&phase_laterhalf_random==1&order_rate>=40",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202761": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "running_style==2&phase_random==1&order_rate<=50",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202762": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "running_style==2&phase_random==1&order_rate<=50",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202772": {
      alternatives: [
        {
          baseDuration: 12e3,
          condition: "running_style==2&distance_type==4&phase_firstquarter_random==2&order_rate<=50",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202792": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "phase_random==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202801": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "phase_laterhalf_random==0",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202802": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "phase_laterhalf_random==0",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202811": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==4&running_style==1&phase_firsthalf_random==2&lastspurt==2",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202812": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==4&running_style==1&phase_firsthalf_random==2&lastspurt==2",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202821": {
      alternatives: [
        {
          baseDuration: 9e3,
          condition: "distance_type==4&running_style==1&is_lastspurt==1&corner==0&order<=3",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202822": {
      alternatives: [
        {
          baseDuration: 9e3,
          condition: "distance_type==4&running_style==1&is_lastspurt==1&corner==0&order<=3",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202831": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "ground_type==2&phase==1&is_activate_any_skill==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 24e3,
          condition: "is_activate_other_skill_detail==1&phase>=2&is_activate_any_skill==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202832": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "ground_type==2&phase==1&is_activate_any_skill==1",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 24e3,
          condition: "is_activate_other_skill_detail==1&phase>=2&is_activate_any_skill==1",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202842": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "ground_type==2&phase_random==1&order_rate<=50",
          effects: [
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202851": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==4&running_style==4&phase_firsthalf_random==2&lastspurt==2",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202852": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==4&running_style==4&phase_firsthalf_random==2&lastspurt==2",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202861": {
      alternatives: [
        {
          baseDuration: 15e3,
          condition: "distance_type==1&phase==0",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202862": {
      alternatives: [
        {
          baseDuration: 15e3,
          condition: "distance_type==1&phase==0",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202871": {
      alternatives: [
        {
          baseDuration: 9e3,
          condition: "distance_type==3&running_style==4&phase>=2&is_finalcorner==1&corner!=0&order_rate>=40",
          effects: [
            {
              modifier: 4e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "202872": {
      alternatives: [
        {
          baseDuration: 9e3,
          condition: "distance_type==3&running_style==4&phase>=2&is_finalcorner==1&corner!=0&order_rate>=40",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202882": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "running_style==4&is_last_straight==1&order>=2&distance_diff_top<=10",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202892": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "running_style==4&phase_laterhalf_random==0&order_rate>=50",
          effects: [
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202902": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "running_style==4&phase_laterhalf_random==1&order_rate>=40",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202912": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "running_style==4&order_rate>=50&is_finalcorner_random==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            },
            {
              modifier: -350,
              target: 9,
              type: 21
            },
            {
              modifier: -350,
              target: 10,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202922": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "running_style==4&phase_random==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            },
            {
              modifier: -200,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202932": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "running_style==4&distance_rate>=50&is_overtake==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "202942": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "distance_type==3&running_style==4&phase_random==1&order_rate>=50",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            },
            {
              modifier: -350,
              target: 9,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "210011": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "phase_random==1",
          effects: [
            {
              modifier: 4200,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "210012": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "phase_random==1",
          effects: [
            {
              modifier: 1800,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "210021": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "phase_random==1",
          effects: [
            {
              modifier: 660,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "210022": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "phase_random==1",
          effects: [
            {
              modifier: 180,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "210031": {
      alternatives: [
        {
          baseDuration: 12e3,
          condition: "phase_random==2",
          effects: [
            {
              modifier: 4800,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "210032": {
      alternatives: [
        {
          baseDuration: 12e3,
          condition: "phase_random==2",
          effects: [
            {
              modifier: 2400,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "210041": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "phase_random==2",
          effects: [
            {
              modifier: 3e3,
              target: 1,
              type: 27
            },
            {
              modifier: 3600,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "210042": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "phase_random==2",
          effects: [
            {
              modifier: 600,
              target: 1,
              type: 27
            },
            {
              modifier: 1200,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "210051": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "phase_random==0",
          effects: [
            {
              modifier: 420,
              target: 1,
              type: 28
            },
            {
              modifier: 18e4,
              target: 1,
              type: 8
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "210052": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "phase_random==0",
          effects: [
            {
              modifier: 180,
              target: 1,
              type: 28
            },
            {
              modifier: 6e4,
              target: 1,
              type: 8
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "210061": {
      alternatives: [
        {
          baseDuration: 12e3,
          condition: "distance_rate_after_random==50",
          effects: [
            {
              modifier: 3e3,
              target: 1,
              type: 27
            },
            {
              modifier: 3e3,
              target: 1,
              type: 31
            },
            {
              modifier: 350,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "210062": {
      alternatives: [
        {
          baseDuration: 12e3,
          condition: "distance_rate_after_random==50",
          effects: [
            {
              modifier: 600,
              target: 1,
              type: 27
            },
            {
              modifier: 1200,
              target: 1,
              type: 31
            },
            {
              modifier: 60,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "210071": {
      alternatives: [
        {
          baseDuration: 12e3,
          condition: "distance_rate_after_random==50&order_rate<=65",
          effects: [
            {
              modifier: 4200,
              target: 1,
              type: 27
            },
            {
              modifier: 2400,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "210072": {
      alternatives: [
        {
          baseDuration: 12e3,
          condition: "distance_rate_after_random==50&order_rate<=65",
          effects: [
            {
              modifier: 1800,
              target: 1,
              type: 27
            },
            {
              modifier: 840,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "210081": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "is_lastspurt==1&phase_random==3",
          effects: [
            {
              modifier: 4200,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "210082": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "is_lastspurt==1&phase_random==3",
          effects: [
            {
              modifier: 1800,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "210091": {
      alternatives: [
        {
          baseDuration: 2e4,
          condition: "phase_laterhalf_random==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "210101": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "phase_random==3&hp_per>=2&is_lastspurt==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            },
            {
              modifier: -200,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "210111": {
      alternatives: [
        {
          baseDuration: 4e4,
          condition: "phase==3&is_overtake==1&is_lastspurt==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "210121": {
      alternatives: [
        {
          baseDuration: 12e3,
          condition: "compete_fight_count>0",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "210131": {
      alternatives: [
        {
          baseDuration: 2e4,
          condition: "activate_count_later_half>=2",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "210141": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "motivation>=4",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 2
            },
            {
              modifier: 4e5,
              target: 1,
              type: 4
            },
            {
              modifier: 4e5,
              target: 1,
              type: 5
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "210261": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "phase==1&blocked_side_continuetime>=2",
          effects: [
            {
              modifier: 4200,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "210262": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "phase==1&blocked_side_continuetime>=2",
          effects: [
            {
              modifier: 1800,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "210271": {
      alternatives: [
        {
          baseDuration: 15e3,
          condition: "phase_firsthalf_random==0",
          effects: [
            {
              modifier: 4800,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "210272": {
      alternatives: [
        {
          baseDuration: 15e3,
          condition: "phase_firsthalf_random==0",
          effects: [
            {
              modifier: 2400,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "210281": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "phase_laterhalf_random==2",
          effects: [
            {
              modifier: 4200,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "210282": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "phase_laterhalf_random==2",
          effects: [
            {
              modifier: 1800,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "210291": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "is_last_straight==1",
          effects: [
            {
              modifier: 4200,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "210292": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "is_last_straight==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "210301": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "distance_type==2&phase_random==1@distance_type==3&phase_random==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "210302": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "distance_type==2&phase_random==1@distance_type==3&phase_random==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "210311": {
      alternatives: [
        {
          baseDuration: 12e3,
          condition: "distance_type==2&distance_rate_after_random==50&base_guts>=1200@distance_type==3&distance_rate_after_random==50&base_guts>=1200",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 12e3,
          condition: "distance_type==2&distance_rate_after_random==50&base_guts<1200@distance_type==3&distance_rate_after_random==50&base_guts<1200",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "300011": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "track_id==10008",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "300021": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "season==4",
          effects: [
            {
              modifier: 8e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "300031": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "always==1",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "300041": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "always==1",
          effects: [
            {
              modifier: -4e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "300051": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "remain_distance>=800&remain_distance<=850",
          effects: [
            {
              modifier: -3e3,
              target: 1,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "300061": {
      alternatives: [
        {
          baseDuration: 5e4,
          condition: "is_last_straight==1",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "300071": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "is_exist_chara_id==1002",
          effects: [
            {
              modifier: 4e5,
              target: 22,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "300081": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "is_exist_chara_id==1002",
          effects: [
            {
              modifier: 4e5,
              target: 22,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "300091": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "is_exist_chara_id==1002",
          effects: [
            {
              modifier: 4e5,
              target: 22,
              type: 3
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "300101": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "is_exist_chara_id==1002&remain_distance_viewer_id>=800&remain_distance_viewer_id<=850",
          effects: [
            {
              modifier: 550,
              target: 22,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "300111": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "always==1",
          effects: [
            {
              modifier: 4e5,
              target: 1,
              type: 1
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "300121": {
      alternatives: [
        {
          baseDuration: -1,
          condition: "always==1",
          effects: [
            {
              modifier: 8e5,
              target: 1,
              type: 2
            }
          ],
          precondition: ""
        }
      ],
      rarity: 2
    },
    "300131": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "remain_distance>=350&remain_distance<=400",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "300141": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "remain_distance>=350&remain_distance<=400",
          effects: [
            {
              modifier: 3500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 5
    },
    "407011": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "distance_type==2&phase_laterhalf_random==0@distance_type==3&phase_laterhalf_random==0",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "407021": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "distance_type==2&phase==1&change_order_onetime<0@distance_type==3&phase==1&change_order_onetime<0",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "407031": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==2&is_lastspurt==1&phase_firsthalf_random==3@distance_type==3&is_lastspurt==1&phase_firsthalf_random==3",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "407041": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==2&phase_laterhalf_random==1&order_rate<=70",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "407051": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "distance_type==2&is_finalcorner_random==1&order_rate>=25",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "407061": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==3&phase_random==1&order_rate<=70",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "407071": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_type==3&phase_random==1&order_rate>=25",
          effects: [
            {
              modifier: 4500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 6
    },
    "900011": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "phase>=2&order>=1&order_rate<=50&change_order_onetime<0",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 22
            },
            {
              modifier: 500,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900021": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_rate>=50&order==1&bashin_diff_behind>=1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900031": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "is_last_straight==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: "phase>=2&order<=3&bashin_diff_infront<=1&is_overtake==1"
        }
      ],
      rarity: 1
    },
    "900041": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "is_finalcorner==1&order<=5&order_rate<=50",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900051": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "remain_distance<=300",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: "phase>=2&order_rate<=40&behind_near_lane_time_set1>=1"
        }
      ],
      rarity: 1
    },
    "900061": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "order>=2&order<=5&order_rate<=50&remain_distance<=201&remain_distance>=199",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900071": {
      alternatives: [
        {
          baseDuration: 36e3,
          condition: "distance_rate>=50&distance_rate<=60&order_rate>50",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900081": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "order>=3&order_rate<=50&remain_distance<=200&bashin_diff_infront<=1@order>=3&order_rate<=50&remain_distance<=200&bashin_diff_behind<=1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900091": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_rate>=50&order==1&bashin_diff_behind<=1@distance_rate>=50&order==2&is_overtake==1",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900101": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "is_finalcorner_laterhalf==1&corner!=0&order>=3&order_rate<=40",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900111": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "is_last_straight==1&change_order_onetime<0&order>=3",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900121": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "is_last_straight==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: "is_finalcorner==1&is_behind_in==1&change_order_onetime<0&order_rate>=40"
        }
      ],
      rarity: 1
    },
    "900131": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "is_finalcorner==1&corner!=0&distance_diff_rate<=30&distance_type==4&lastspurt==2",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 3e4,
          condition: "is_finalcorner==1&corner!=0&distance_diff_rate<=30",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900141": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "is_last_straight==1&hp_per>=30&order<=2",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900151": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "is_finalcorner==1&bashin_diff_behind<=1&order<=4@is_finalcorner==1&bashin_diff_infront<=1&order<=4",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900161": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "is_finalcorner==1&order>=2&order_rate<=75&is_behind_in==1&change_order_onetime<0",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: "phase==1&blocked_side_continuetime>=2"
        },
        {
          baseDuration: 3e4,
          condition: "is_finalcorner==1&order>=2&order_rate<=75&is_behind_in==1&change_order_onetime<0",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900171": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "is_last_straight==1&change_order_up_end_after>=3",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900181": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "is_finalcorner==1&corner!=0&order>=3&change_order_onetime<0",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900191": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "change_order_up_end_after>=2",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            },
            {
              modifier: 150,
              target: 1,
              type: 28
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900201": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "phase>=2&corner!=0&order==1",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900211": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_rate>=50&corner==0&order_rate>=70&order_rate<=75&is_overtake==1@distance_rate>=50&corner==0&order_rate<=30&order_rate>=20",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            },
            {
              modifier: 500,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900221": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_rate>=50&order>=2&order_rate<=40&blocked_side_continuetime>=2",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900231": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "phase>=2&is_finalcorner==1&order<=4&temptation_count==0",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 3e4,
          condition: "phase>=2&is_finalcorner==1&order<=4",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900241": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "is_finalcorner==1&blocked_side_continuetime>=2&order<=3",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900251": {
      alternatives: [
        {
          baseDuration: 36e3,
          condition: "distance_rate>=50&order_rate>=40&order_rate<=70",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            },
            {
              modifier: -250,
              target: 9,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900261": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "is_badstart==0&order<=3&is_last_straight==1&order_rate_in20_continue==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 3e4,
          condition: "is_badstart==0&order<=3&is_last_straight==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900271": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "phase>=2&corner!=0&order_rate>=65&order_rate<=70",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900281": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_rate>=45&distance_rate<=60&order>=3&order_rate<=50&hp_per<=70",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900291": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_diff_top<=5&remain_distance<=300&order_rate<=40",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900301": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "is_last_straight==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: "phase>=2&order<=4&change_order_onetime<0"
        }
      ],
      rarity: 1
    },
    "900311": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "remain_distance<=299&remain_distance>=295&order<=2&slope==0@remain_distance<=299&remain_distance>=295&order<=2&slope==2",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: "remain_distance<=305&remain_distance>=300&slope==1"
        },
        {
          baseDuration: 3e4,
          condition: "remain_distance<=299&remain_distance>=295&order<=2",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900321": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_rate>=50&corner!=0&order>=3&order_rate<=40",
          effects: [
            {
              modifier: 150,
              target: 1,
              type: 9
            },
            {
              modifier: 500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900331": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "is_last_straight==1&distance_diff_top>=5&order_rate<80",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 3e4,
          condition: "is_last_straight==1&distance_diff_top>=5&order_rate>=80",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900341": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "compete_fight_count>0",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: "distance_rate>=50&order_rate_out40_continue==1"
        }
      ],
      rarity: 1
    },
    "900351": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "is_last_straight==1&order<=5",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: "is_finalcorner==1&blocked_side_continuetime>=2"
        }
      ],
      rarity: 1
    },
    "900361": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "is_last_straight==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            },
            {
              modifier: 150,
              target: 1,
              type: 28
            }
          ],
          precondition: "is_finalcorner==1&order_rate>=40&order_rate<=75&lane_type==0"
        }
      ],
      rarity: 1
    },
    "900371": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "temptation_count==0&order>=3&is_last_straight==1&order_rate_in80_continue==1&order_rate_out40_continue==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 3e4,
          condition: "temptation_count==0&order>=3&is_last_straight==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900381": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_rate>=50&distance_rate<=65&order>=2&order_rate<=40&change_order_onetime<0",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900391": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "is_last_straight==1&blocked_side_continuetime>=2",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900401": {
      alternatives: [
        {
          baseDuration: 36e3,
          condition: "distance_rate>=50&order_rate>=40&order_rate<=70&is_overtake==1",
          effects: [
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900411": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_rate>=50&order<=3&blocked_side_continuetime>=2",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900421": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "remain_distance<=201&remain_distance>=199&distance_diff_top<=5&order>=2",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 3e4,
          condition: "remain_distance<=201&remain_distance>=199&distance_diff_top<=10&order>=2",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900431": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "compete_fight_count>0&ground_type==2",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            },
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 3e4,
          condition: "compete_fight_count>0",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900441": {
      alternatives: [
        {
          baseDuration: 36e3,
          condition: "remain_distance<=300",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: "order_rate_out50_continue==1&temptation_count==0&is_finalcorner==1"
        }
      ],
      rarity: 1
    },
    "900451": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "phase_random==1&order>=2&order_rate<=40",
          effects: [
            {
              modifier: 350,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900461": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "phase==1&corner==0&order<=2&bashin_diff_behind<=1",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900471": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "phase>=2&remain_distance<=401&remain_distance>=399&order_rate<=40&grade==100&popularity<=3",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 3e4,
          condition: "phase>=2&remain_distance<=401&remain_distance>=399&order_rate<=40",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900481": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "is_last_straight==1&order_rate<=40&overtake_target_time>=1@is_last_straight==1&order_rate<=40&is_overtake==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900491": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "remain_distance<=400&order_rate>=30&order_rate<=50&popularity>=4",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: "is_finalcorner==1&is_overtake==1"
        },
        {
          baseDuration: 3e4,
          condition: "remain_distance<=400&order_rate>=30&order_rate<=50&popularity<4",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: "is_finalcorner==1&is_overtake==1"
        }
      ],
      rarity: 1
    },
    "900501": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "is_finalcorner==1&order_rate>=40&order_rate<=75&is_overtake==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900511": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "phase>=2&is_finalcorner_laterhalf==1&order>=3&order_rate<=40@phase>=2&is_finalcorner==1&corner==0&order>=3&order_rate<=40",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: "phase==1&blocked_side_continuetime>=2&corner!=0"
        }
      ],
      rarity: 1
    },
    "900521": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "is_finalcorner==1&corner!=0&order_rate>50&near_count>=1",
          effects: [
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900531": {
      alternatives: [
        {
          baseDuration: 12e3,
          condition: "phase>=2&order_rate>=50&is_finalcorner==1&bashin_diff_infront<=1",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 31
            },
            {
              modifier: 500,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900541": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "remain_distance<=150&order_rate<=50",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: "order_rate>=45&distance_rate>=50&change_order_onetime<0"
        }
      ],
      rarity: 1
    },
    "900551": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_rate<=50&distance_rate>=40&order_rate<=80&order_rate>=50&near_count>=1&visiblehorse>=4",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 3e4,
          condition: "distance_rate<=50&distance_rate>=40&order_rate<=80&order_rate>=50&near_count>=1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900561": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "phase>=2&order>=3&blocked_front==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            },
            {
              modifier: 500,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900571": {
      alternatives: [
        {
          baseDuration: 36e3,
          condition: "distance_type==3&phase_laterhalf_random==1&order_rate>50@distance_type==4&phase_laterhalf_random==1&order_rate>50",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 36e3,
          condition: "distance_type==1&phase_laterhalf_random==1&order_rate>50@distance_type==2&phase_laterhalf_random==1&order_rate>50",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900581": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "phase>=2&change_order_onetime<0",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900591": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "phase>=2&corner!=0&is_finalcorner==0&temptation_count==0&order_rate>=50&order_rate<=70@phase==1&corner!=0&is_finalcorner==1&temptation_count==0&order_rate>=50&order_rate<=70",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900601": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "phase>=2&order==3&bashin_diff_behind<=1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900611": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "temptation_count==0&remain_distance<=201&remain_distance>=199&order>=4&order_rate<=70",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900621": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_rate>=50&phase==1&order>=3&order_rate<=70",
          effects: [
            {
              modifier: 150,
              target: 1,
              type: 9
            },
            {
              modifier: 500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900631": {
      alternatives: [
        {
          baseDuration: 36e3,
          condition: "is_lastspurt==1&phase==3&temptation_count==0",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900641": {
      alternatives: [
        {
          baseDuration: 36e3,
          condition: "distance_rate>=50&order_rate_in20_continue==1",
          effects: [
            {
              modifier: 150,
              target: 1,
              type: 9
            },
            {
              modifier: 500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900651": {
      alternatives: [
        {
          baseDuration: 36e3,
          condition: "distance_type==1&phase_laterhalf_random==1&order_rate<=50@distance_type==2&phase_laterhalf_random==1&order_rate<=50",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 3e4,
          condition: "distance_type==3&phase_laterhalf_random==1&order_rate<=50@distance_type==4&phase_laterhalf_random==1&order_rate<=50",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900661": {
      alternatives: [
        {
          baseDuration: 104e3,
          condition: "distance_rate>=34&distance_rate<=36&order==1&bashin_diff_behind>=1",
          effects: [
            {
              modifier: 350,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 5e6,
          condition: "phase==3&is_activate_other_skill_detail==1",
          effects: [
            {
              modifier: -500,
              target: 1,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900671": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "is_last_straight_onetime==1&order>=2&order<=5&distance_diff_top<=5",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 3e4,
          condition: "is_last_straight_onetime==1&order>=2&order<=5&distance_diff_top>5",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900681": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "phase==2&straight_front_type==2&order<=2",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 3e4,
          condition: "distance_rate>=50&corner==3&order<=2",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900691": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "remain_distance<=300&order_rate<=40&bashin_diff_infront<=1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900701": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "remain_distance>=799&remain_distance<=801&order_rate>=30&order_rate<=60&course_distance==2400&popularity<=3",
          effects: [
            {
              modifier: 3e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900701-1": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "remain_distance>=799&remain_distance<=801&order_rate>=30&order_rate<=60",
          effects: [
            {
              modifier: 700,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900711": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "is_last_straight==1&bashin_diff_behind<=1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            },
            {
              modifier: -100,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900721": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "remain_distance<=300&order_rate<=40",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: "is_finalcorner==1&change_order_onetime<0"
        }
      ],
      rarity: 1
    },
    "900741": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_rate>=50&order_rate>=40&order_rate<=80",
          effects: [
            {
              modifier: 350,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900761": {
      alternatives: [
        {
          baseDuration: 36e3,
          condition: "distance_type==4&distance_rate>=50&distance_rate<=51&order_rate>=30&order_rate<=80",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            },
            {
              modifier: 350,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 3e4,
          condition: "distance_rate>=50&distance_rate<=51&order_rate>=30&order_rate<=80",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900771": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "remain_distance<=401&remain_distance>=399",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: "distance_rate>=60&phase==1&order>=2&order_rate<=40"
        }
      ],
      rarity: 1
    },
    "900781": {
      alternatives: [
        {
          baseDuration: 48e3,
          condition: "is_finalcorner_laterhalf==1&distance_diff_rate<=50&order==2",
          effects: [
            {
              modifier: 700,
              target: 1,
              type: 31
            }
          ],
          precondition: "distance_rate>=50&order_rate_out20_continue==1"
        },
        {
          baseDuration: 48e3,
          condition: "is_finalcorner_laterhalf==1&distance_diff_rate<=50",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 31
            }
          ],
          precondition: "distance_rate>=50&order_rate_out20_continue==1"
        }
      ],
      rarity: 1
    },
    "900831": {
      alternatives: [
        {
          baseDuration: 36e3,
          condition: "distance_rate>=40&corner==0&slope==2&order_rate>=40&order_rate<=80",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 3e4,
          condition: "distance_rate>=40&corner==0&order_rate>=40&order_rate<=80",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900841": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "is_last_straight==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 22
            }
          ],
          precondition: "phase>=2&order_rate>=50"
        }
      ],
      rarity: 1
    },
    "900851": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_rate>=66&distance_rate<=68&order_rate>=60&order_rate<=90&temptation_count==0",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 22
            },
            {
              modifier: -250,
              target: 7,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900861": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "remain_distance>=999&remain_distance<=1001&order_rate>=20&order_rate<=50",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900871": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "remain_distance<=400&order<=2&overtake_target_time>=1",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900881": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==3&remain_distance<=400",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: "change_order_up_middle>=1&is_finalcorner==1&corner!=0&order_rate<=70&order_rate>=40"
        },
        {
          baseDuration: 3e4,
          condition: "remain_distance<=400",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: "is_finalcorner==1&corner!=0&order_rate<=70&order_rate>=40"
        }
      ],
      rarity: 1
    },
    "900891": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_rate>=45&distance_rate<=55&order_rate>=20&order_rate<=50&course_distance>=2400",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            },
            {
              modifier: 50,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 3e4,
          condition: "distance_rate>=45&distance_rate<=55&order_rate>=20&order_rate<=50",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            },
            {
              modifier: 35,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900911": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "remain_distance<=300",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: "phase>=2&is_last_straight_onetime==1&order_rate>=30&order_rate<=70&temptation_count==0"
        },
        {
          baseDuration: 3e4,
          condition: "remain_distance<=300",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            }
          ],
          precondition: "phase>=2&is_last_straight_onetime==1&order_rate>=30&order_rate<=70"
        }
      ],
      rarity: 1
    },
    "900931": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==1&phase_firsthalf_random==2&order_rate<=50&order_rate>=20@distance_type==2&phase_firsthalf_random==2&order_rate<=50&order_rate>=20",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 3e4,
          condition: "distance_type==3&phase_firsthalf_random==2&order_rate<=50&order_rate>=20@distance_type==4&phase_firsthalf_random==2&order_rate<=50&order_rate>=20",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900981": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "phase_laterhalf_random==1",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "900991": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "is_lastspurt==1&order_rate<=40&order_rate>=30&ground_type==2",
          effects: [
            {
              modifier: 700,
              target: 1,
              type: 31
            }
          ],
          precondition: "phase==1&blocked_side_continuetime>=2&corner!=0"
        }
      ],
      rarity: 1
    },
    "901001": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "remain_distance>=299&remain_distance<=301&order_rate>=20&order_rate<=40&distance_diff_top<=5&ground_type==2",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            },
            {
              modifier: 500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 3e4,
          condition: "remain_distance>=299&remain_distance<=301&order_rate>=20&order_rate<=40",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "901041": {
      alternatives: [
        {
          baseDuration: 36e3,
          condition: "corner==3&order==1&track_id==10006&distance_type==3",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            },
            {
              modifier: 50,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 3e4,
          condition: "corner==3&order==1",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            },
            {
              modifier: 50,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "901051": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_rate>=50&distance_rate<=55&order_rate>=40&order_rate<=80&distance_type==3&activate_count_all>=7",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 3e4,
          condition: "distance_rate>=50&distance_rate<=55&order_rate>=40&order_rate<=80",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "901061": {
      alternatives: [
        {
          baseDuration: 36e3,
          condition: "distance_type==4&order_rate>=40&order_rate<=70&is_finalcorner_laterhalf==1&popularity>=4",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 36e3,
          condition: "order_rate>=40&order_rate<=70&is_finalcorner_laterhalf==1",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "901071": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "phase>=2&is_last_straight==1&order==1",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "901081": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_rate>=50&distance_rate<=51&order_rate>=50",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 18e3,
          condition: "phase>=2&is_activate_other_skill_detail==1&is_finalcorner==1&corner!=0&is_overtake==1",
          effects: [
            {
              modifier: 350,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910011": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "phase==1&order>=2&order_rate<=70&activate_count_middle>=2",
          effects: [
            {
              modifier: 150,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910021": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_rate>=66&distance_rate<=68&corner==3&order==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 22
            }
          ],
          precondition: "phase==1&bashin_diff_behind>=3&order==1"
        },
        {
          baseDuration: 3e4,
          condition: "distance_rate>=66&distance_rate<=68&order==1",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910031": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "is_last_straight==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: "is_finalcorner==1&is_overtake==1&order<=5&order_rate<=50&overtake_target_no_order_up_time>=2"
        }
      ],
      rarity: 1
    },
    "910041": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_rate>=50&activate_count_heal>=1&order<=3",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910051": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "is_finalcorner==1&change_order_onetime<0&order_rate<=40",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910061": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "activate_count_heal>=3&distance_rate>=50",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            },
            {
              modifier: 50,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910071": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_rate_after_random==50",
          effects: [
            {
              modifier: 350,
              target: 1,
              type: 27
            },
            {
              modifier: 1e4,
              target: 1,
              type: 37
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910081": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "slope==0@slope==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            },
            {
              modifier: 500,
              target: 1,
              type: 31
            }
          ],
          precondition: "phase>=1&slope==2&order_rate>=50&order_rate<=80&track_id==10006"
        },
        {
          baseDuration: 24e3,
          condition: "slope==0@slope==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: "phase>=1&slope==2&order_rate>=50&order_rate<=80"
        }
      ],
      rarity: 1
    },
    "910091": {
      alternatives: [
        {
          baseDuration: 36e3,
          condition: "distance_rate>=50&corner==0&order==1&bashin_diff_behind<=1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 36e3,
          condition: "distance_rate>=50&corner==0&order<=2",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910101": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_diff_top<=5&order>=2&order_rate<=40&remain_distance<=201&remain_distance>=199",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            },
            {
              modifier: 350,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 3e4,
          condition: "order>=2&order_rate<=40&remain_distance<=201&remain_distance>=199",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910111": {
      alternatives: [
        {
          baseDuration: 0,
          condition: "phase==1&change_order_onetime>0&order_rate>=40",
          effects: [
            {
              modifier: 350,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910121": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_rate>=60&phase==1&slope==2&order_rate>=50",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            },
            {
              modifier: 500,
              target: 1,
              type: 31
            }
          ],
          precondition: "change_order_up_middle>=3"
        }
      ],
      rarity: 1
    },
    "910131": {
      alternatives: [
        {
          baseDuration: 36e3,
          condition: "phase>=2&is_finalcorner==1&order<=4&overtake_target_time>=1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910141": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "is_finalcorner==1&corner!=0&is_overtake==1&order>=4&order_rate<=75",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910151": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "remain_distance<=401&remain_distance>=399&order_rate<=40&activate_count_all>=7",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 3e4,
          condition: "remain_distance<=401&remain_distance>=399&order_rate<=40&activate_count_all<=6",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910161": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "phase>=2&is_finalcorner_laterhalf==1&order_rate<=40",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910171": {
      alternatives: [
        {
          baseDuration: 36e3,
          condition: "is_finalcorner==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: "phase>=2&order_rate<=50&overtake_target_time>=2"
        }
      ],
      rarity: 1
    },
    "910181": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "phase==1&order>=3&order_rate<=50&is_overtake==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910191": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "near_count>=3&phase==1&corner!=0&order_rate>=40",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910201": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "phase>=2&corner==0&order<=2&straight_front_type==2",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            },
            {
              modifier: 700,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 3e4,
          condition: "phase>=2&corner==0&order<=2",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910211": {
      alternatives: [
        {
          baseDuration: 36e3,
          condition: "activate_count_middle>=2",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            },
            {
              modifier: 250,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910221": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "remain_distance>=401&phase>=2&is_finalcorner==1&order_rate>=20&order_rate<=40",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            },
            {
              modifier: 500,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 3e4,
          condition: "phase>=2&is_finalcorner==1&order_rate>=20&order_rate<=40",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910231": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "order_rate_in50_continue==1&phase==1&distance_rate>=50&order>=2&order_rate<=40",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910241": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "is_finalcorner==1&order_rate<=40&change_order_onetime<0",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 24e3,
          condition: "is_finalcorner==1&order_rate>=50&order_rate<=80&change_order_onetime<0",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910251": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==4&phase>=2&is_finalcorner==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 22
            }
          ],
          precondition: "distance_rate>=50&order_rate_out40_continue==1"
        },
        {
          baseDuration: 3e4,
          condition: "phase>=2&is_finalcorner==1",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 22
            }
          ],
          precondition: "distance_rate>=50&order_rate_out40_continue==1"
        }
      ],
      rarity: 1
    },
    "910261": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "order<=4&phase==1&corner!=0&bashin_diff_behind<=3",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            },
            {
              modifier: 35,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910271": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_rate>=60&slope==2&phase==1&order>=2&distance_diff_top<=10&distance_type==3",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            },
            {
              modifier: 500,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 24e3,
          condition: "distance_rate>=60&slope==2&phase==1&order>=2&distance_diff_top<=10&distance_type!=3",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910291": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_rate>=45&distance_rate<=55&order_rate>=20&order_rate<=50&is_overtake==1&distance_type==2",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 24e3,
          condition: "distance_rate>=45&distance_rate<=55&order_rate>=20&order_rate<=50&is_overtake==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910301": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "phase==1&order>=2&order_rate<=50",
          effects: [
            {
              modifier: 150,
              target: 1,
              type: 9
            },
            {
              modifier: -25,
              target: 9,
              type: 9
            },
            {
              modifier: 500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910311": {
      alternatives: [
        {
          baseDuration: 36e3,
          condition: "phase_firsthalf_random==1&order_rate<=30",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            },
            {
              modifier: 50,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910321": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "distance_rate>=50&corner!=0&order_rate>=20&order_rate<=50&track_id==10005",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            },
            {
              modifier: 250,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 24e3,
          condition: "distance_rate>=50&corner!=0&order_rate>=20&order_rate<=50",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910341": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "is_last_straight_onetime==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: "phase>=2&corner!=0&order_rate>=60&is_overtake==1"
        }
      ],
      rarity: 1
    },
    "910351": {
      alternatives: [
        {
          baseDuration: 36e3,
          condition: "is_lastspurt==1&is_last_straight==1&order_rate>=40",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            },
            {
              modifier: 500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910361": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "phase>=2&is_finalcorner_laterhalf==1&is_overtake==1@phase>=2&is_finalcorner==1&corner==0&is_overtake==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: "phase==1&change_order_onetime>0&order_rate>=50&order_rate<=80"
        },
        {
          baseDuration: 3e4,
          condition: "phase>=2&is_finalcorner_laterhalf==1&is_overtake==1@phase>=2&is_finalcorner==1&corner==0&is_overtake==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910371": {
      alternatives: [
        {
          baseDuration: 36e3,
          condition: "change_order_up_finalcorner_after>=2&is_last_straight==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910381": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "remain_distance<=350&order_rate<=40&order_rate>=20&bashin_diff_behind<=1",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910391": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "slope==0@slope==2",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: "phase>=1&slope==1&order_rate>=40&order_rate<=80"
        }
      ],
      rarity: 1
    },
    "910401": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "is_finalcorner==1&corner!=0&order_rate>=30&order_rate<=70&blocked_side_continuetime>=2",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910411": {
      alternatives: [
        {
          baseDuration: 6e3,
          condition: "order_rate<=20&remain_distance<=401&remain_distance>=399",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910451": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "is_last_straight==1&order<=4&bashin_diff_infront<=1",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            },
            {
              modifier: 1e3,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910461": {
      alternatives: [
        {
          baseDuration: 36e3,
          condition: "distance_rate>=40&distance_rate<=50&distance_diff_rate<=10&ground_type==2",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            },
            {
              modifier: 50,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 36e3,
          condition: "distance_rate>=40&distance_rate<=50&distance_diff_rate<=10",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910481": {
      alternatives: [
        {
          baseDuration: 36e3,
          condition: "distance_rate>=40&distance_rate<=50&order_rate>=40&order_rate<=80&motivation==5",
          effects: [
            {
              modifier: 1e3,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 36e3,
          condition: "distance_rate>=40&distance_rate<=50&order_rate>=40&order_rate<=80",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910501": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "phase>=2&is_finalcorner_laterhalf==1&order_rate<=75&order_rate>=40",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910511": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "order>=2&order_rate<=70&remain_distance<=201&remain_distance>=199&near_count>=3",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            },
            {
              modifier: 350,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 3e4,
          condition: "order>=2&order_rate<=70&remain_distance<=201&remain_distance>=199",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910521": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "is_finalcorner==1&corner!=0&distance_diff_top>=7",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910531": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==1&remain_distance<=201&remain_distance>=199&order_rate>=20&order_rate<=50&change_order_up_end_after>=1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 3e4,
          condition: "remain_distance<=201&remain_distance>=199&order_rate>=20&order_rate<=50",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910561": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_rate>=50&order_rate>=40&overtake_target_time>=2",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910581": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "is_last_straight_onetime==1&order_rate<=40",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            },
            {
              modifier: -250,
              target: 9,
              type: 21
            },
            {
              modifier: -250,
              target: 10,
              type: 21
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910591": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_rate>=60&slope==2&phase==1&order_rate>=40&order_rate<=80&remain_distance>=500",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910601": {
      alternatives: [
        {
          baseDuration: 36e3,
          condition: "is_last_straight==1&order_rate>=40&order_rate<=70&popularity>=4",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: "is_finalcorner==1&change_order_onetime<0"
        },
        {
          baseDuration: 3e4,
          condition: "is_last_straight==1&order_rate>=40&order_rate<=70&popularity<4",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: "is_finalcorner==1&change_order_onetime<0"
        }
      ],
      rarity: 1
    },
    "910611": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "is_last_straight==1",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: "distance_rate>=50&order_rate_out70_continue==1&temptation_count==0"
        }
      ],
      rarity: 1
    },
    "910621": {
      alternatives: [
        {
          baseDuration: 12e3,
          condition: "distance_rate>=50&corner!=0&order_rate>=40&order_rate<=80&distance_type==3",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            },
            {
              modifier: 500,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 12e3,
          condition: "distance_rate>=50&corner!=0&order_rate>=40&order_rate<=80",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910641": {
      alternatives: [
        {
          baseDuration: 42e3,
          condition: "distance_rate>=40&corner==0&order==1",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910671": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_rate>=40&distance_rate<=50&order_rate>=40&order_rate<=80",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            },
            {
              modifier: 50,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910681": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "phase>=2&corner!=0&remain_distance>=600&order<=3",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 22
            },
            {
              modifier: 500,
              target: 1,
              type: 31
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910691": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "remain_distance<=651&remain_distance>=649&order_rate<=40&order_rate>=30",
          effects: [
            {
              modifier: 2e3,
              target: 1,
              type: 31
            }
          ],
          precondition: "phase==1&blocked_side_continuetime>=2"
        }
      ],
      rarity: 1
    },
    "910711": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "phase>=2&is_last_straight==1&order_rate>=20&order_rate<=40&bashin_diff_behind<=1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            },
            {
              modifier: 350,
              target: 1,
              type: 22
            },
            {
              modifier: -300,
              target: 1,
              type: 9
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910741": {
      alternatives: [
        {
          baseDuration: 12e3,
          condition: "phase==1&order_rate>=40&order_rate<=80",
          effects: [
            {
              modifier: 350,
              target: 1,
              type: 9
            },
            {
              modifier: -1500,
              target: 1,
              type: 21
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 48e3,
          condition: "is_activate_other_skill_detail==1&base_stamina>=1200&phase>=2",
          effects: [
            {
              modifier: 350,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "910831": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "is_last_straight==1",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: "distance_rate>=50&distance_rate<=51&order_rate>=40&order_rate<=80"
        }
      ],
      rarity: 1
    },
    "920011": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "phase>=2&is_finalcorner==1&corner!=0&is_activate_any_skill==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: "track_id==10005"
        },
        {
          baseDuration: 3e4,
          condition: "phase>=2&is_finalcorner==1&corner!=0&is_activate_any_skill==1",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "920031": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "phase>=2&is_finalcorner_laterhalf==1&course_distance>=2400&course_distance<=2500@phase>=2&is_finalcorner==1&corner==0&course_distance>=2400&course_distance<=2500",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            },
            {
              modifier: 350,
              target: 1,
              type: 22
            }
          ],
          precondition: "distance_rate>=50&order_rate<=50&overtake_target_time>=2"
        },
        {
          baseDuration: 3e4,
          condition: "phase>=2&is_finalcorner_laterhalf==1@phase>=2&is_finalcorner==1&corner==0",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: "distance_rate>=50&order_rate<=50&overtake_target_time>=2"
        }
      ],
      rarity: 1
    },
    "920071": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_type==3&is_finalcorner==1&is_overtake==1&order_rate>=50&is_badstart==1@distance_type==4&is_finalcorner==1&is_overtake==1&order_rate>=50&is_badstart==1",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 3e4,
          condition: "distance_type==3&is_finalcorner==1&is_overtake==1&order_rate>=50@distance_type==4&is_finalcorner==1&is_overtake==1&order_rate>=50",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "920131": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "distance_rate>=50&order_rate<=40",
          effects: [
            {
              modifier: 350,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "920601": {
      alternatives: [
        {
          baseDuration: 24e3,
          condition: "phase>=2&is_finalcorner==1&order_rate>=40&distance_type==3",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 22
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 24e3,
          condition: "phase>=2&is_finalcorner==1&order_rate>=40",
          effects: [
            {
              modifier: 2500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "920671": {
      alternatives: [
        {
          baseDuration: 3e4,
          condition: "phase_laterhalf_random==1&order_rate>=40&order_rate<=80&distance_type==3",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 3e4,
          condition: "phase_laterhalf_random==1&order_rate>=40&order_rate<=80&distance_type!=3",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    },
    "920681": {
      alternatives: [
        {
          baseDuration: 18e3,
          condition: "phase<=1&change_order_onetime>0&accumulatetime>=5&order_rate<=50@phase<=1&blocked_side_continuetime>=2&accumulatetime>=5&order_rate<=50",
          effects: [
            {
              modifier: 1500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        },
        {
          baseDuration: 36e3,
          condition: "is_activate_other_skill_detail==1&order<=2&distance_rate>=50&distance_type==4",
          effects: [
            {
              modifier: 500,
              target: 1,
              type: 27
            }
          ],
          precondition: ""
        }
      ],
      rarity: 1
    }
  };

  // vendor/RaceSolverBuilder.ts
  var GroundSpeedModifier = Object.freeze(
    [
      null,
      // ground types started at 1
      [0, 0, 0, 0, -50],
      [0, 0, 0, 0, -50]
    ].map((o) => Object.freeze(o))
  );
  var GroundPowerModifier = Object.freeze(
    [null, [0, 0, -50, -50, -50], [0, -100, -50, -100, -100]].map(
      (o) => Object.freeze(o)
    )
  );
  var StrategyProficiencyModifier = Object.freeze([
    1.1,
    1,
    0.85,
    0.75,
    0.6,
    0.4,
    0.2,
    0.1
  ]);
  var Asitame;
  ((Asitame2) => {
    Asitame2.StrategyDistanceCoefficient = Object.freeze([
      [],
      // distances are 1-indexed (as are strategies, hence the 0 in the first column for every row)
      [0, 1, 0.7, 0.75, 0.7, 1],
      // short (nige, senkou, sasi, oikomi, oonige)
      [0, 1, 0.8, 0.7, 0.75, 1],
      // mile
      [0, 1, 0.9, 0.875, 0.86, 1],
      // medium
      [0, 1, 0.9, 1, 0.9, 1]
      // long
    ]);
    Asitame2.BaseModifier = 875e-5;
    function calcApproximateModifier(power, strategy, distance) {
      return Asitame2.BaseModifier * Math.sqrt(power - 1200) * Asitame2.StrategyDistanceCoefficient[distance][strategy];
    }
    Asitame2.calcApproximateModifier = calcApproximateModifier;
  })(Asitame || (Asitame = {}));
  var StaminaSyoubu;
  ((StaminaSyoubu2) => {
    function distanceFactor(distance) {
      if (distance < 2101) return 0;
      else if (distance < 2201) return 0.5;
      else if (distance < 2401) return 1;
      else if (distance < 2601) return 1.2;
      else return 1.5;
    }
    StaminaSyoubu2.distanceFactor = distanceFactor;
    function calcApproximateModifier(stamina, distance) {
      const randomFactor = 1;
      return Math.sqrt(stamina - 1200) * 85e-4 * distanceFactor(distance) * randomFactor;
    }
    StaminaSyoubu2.calcApproximateModifier = calcApproximateModifier;
  })(StaminaSyoubu || (StaminaSyoubu = {}));
  function parseStrategy(s) {
    if (typeof s != "string") {
      return s;
    }
    switch (s.toUpperCase()) {
      case "NIGE":
        return 1 /* Nige */;
      case "SENKOU":
        return 2 /* Senkou */;
      case "SASI":
      case "SASHI":
        return 3 /* Sasi */;
      case "OIKOMI":
        return 4 /* Oikomi */;
      case "OONIGE":
        return 5 /* Oonige */;
      default:
        throw new Error("Invalid running strategy.");
    }
  }
  function parseAptitude(a, type) {
    if (typeof a != "string") {
      return a;
    }
    switch (a.toUpperCase()) {
      case "S":
        return 0 /* S */;
      case "A":
        return 1 /* A */;
      case "B":
        return 2 /* B */;
      case "C":
        return 3 /* C */;
      case "D":
        return 4 /* D */;
      case "E":
        return 5 /* E */;
      case "F":
        return 6 /* F */;
      case "G":
        return 7 /* G */;
      default:
        throw new Error("Invalid " + type + " aptitude.");
    }
  }
  function parseGroundCondition(g) {
    if (typeof g != "string") {
      return g;
    }
    switch (g.toUpperCase()) {
      case "GOOD":
        return 1 /* Good */;
      case "YIELDING":
        return 2 /* Yielding */;
      case "SOFT":
        return 3 /* Soft */;
      case "HEAVY":
        return 4 /* Heavy */;
      default:
        throw new Error("Invalid ground condition.");
    }
  }
  function parseWeather(w) {
    if (typeof w != "string") {
      return w;
    }
    switch (w.toUpperCase()) {
      case "SUNNY":
        return 1 /* Sunny */;
      case "CLOUDY":
        return 2 /* Cloudy */;
      case "RAINY":
        return 3 /* Rainy */;
      case "SNOWY":
        return 4 /* Snowy */;
      default:
        throw new Error("Invalid weather.");
    }
  }
  function parseSeason(s) {
    if (typeof s != "string") {
      return s;
    }
    switch (s.toUpperCase()) {
      case "SPRING":
        return 1 /* Spring */;
      case "SUMMER":
        return 2 /* Summer */;
      case "AUTUMN":
        return 3 /* Autumn */;
      case "WINTER":
        return 4 /* Winter */;
      case "SAKURA":
        return 5 /* Sakura */;
      default:
        throw new Error("Invalid season.");
    }
  }
  function parseTime(t) {
    if (typeof t != "string") {
      return t;
    }
    switch (t.toUpperCase()) {
      case "NONE":
      case "NOTIME":
        return 0 /* NoTime */;
      case "MORNING":
        return 1 /* Morning */;
      case "MIDDAY":
        return 2 /* Midday */;
      case "EVENING":
        return 3 /* Evening */;
      case "NIGHT":
        return 4 /* Night */;
      default:
        throw new Error("Invalid race time.");
    }
  }
  function parseGrade(g) {
    if (typeof g != "string") {
      return g;
    }
    switch (g.toUpperCase()) {
      case "G1":
        return 100 /* G1 */;
      case "G2":
        return 200 /* G2 */;
      case "G3":
        return 300 /* G3 */;
      case "OP":
        return 400 /* OP */;
      case "PRE-OP":
      case "PREOP":
        return 700 /* PreOP */;
      case "MAIDEN":
        return 800 /* Maiden */;
      case "DEBUT":
        return 900 /* Debut */;
      case "DAILY":
        return 999 /* Daily */;
      default:
        throw new Error("Invalid race grade.");
    }
  }
  function adjustOvercap(stat) {
    return stat > 1200 ? 1200 + Math.floor((stat - 1200) / 2) : stat;
  }
  function buildBaseStats(horseDesc, mood) {
    const motivCoef = 1 + 0.02 * mood;
    return Object.freeze({
      speed: adjustOvercap(horseDesc.speed) * motivCoef,
      stamina: adjustOvercap(horseDesc.stamina) * motivCoef,
      power: adjustOvercap(horseDesc.power) * motivCoef,
      guts: adjustOvercap(horseDesc.guts) * motivCoef,
      wisdom: adjustOvercap(horseDesc.wisdom) * motivCoef,
      strategy: parseStrategy(horseDesc.strategy),
      distanceAptitude: parseAptitude(horseDesc.distanceAptitude, "distance"),
      surfaceAptitude: parseAptitude(horseDesc.surfaceAptitude, "surface"),
      strategyAptitude: parseAptitude(horseDesc.strategyAptitude, "strategy"),
      rawStamina: horseDesc.stamina * motivCoef
    });
  }
  function buildAdjustedStats(baseStats, course, ground) {
    const raceCourseModifier = CourseHelpers.courseSpeedModifier(
      course,
      baseStats
    );
    return Object.freeze({
      speed: Math.max(
        baseStats.speed * raceCourseModifier + GroundSpeedModifier[course.surface][ground],
        1
      ),
      stamina: baseStats.stamina,
      power: Math.max(
        baseStats.power + GroundPowerModifier[course.surface][ground],
        1
      ),
      guts: baseStats.guts,
      wisdom: baseStats.wisdom * StrategyProficiencyModifier[baseStats.strategyAptitude],
      strategy: baseStats.strategy,
      distanceAptitude: baseStats.distanceAptitude,
      surfaceAptitude: baseStats.surfaceAptitude,
      strategyAptitude: baseStats.strategyAptitude,
      rawStamina: baseStats.rawStamina
    });
  }
  function isTarget(self, targetType) {
    return targetType == 2 /* All */ || self == 3 /* Any */ || self == 1 /* Self */ == (targetType == 1 /* Self */);
  }
  function buildSkillEffects(skill, perspective) {
    return skill.effects.reduce((acc, ef) => {
      if (isTarget(perspective, ef.target) && SkillType.hasOwnProperty(ef.type)) {
        acc.push({
          type: ef.type,
          baseDuration: skill.baseDuration / 1e4,
          modifier: ef.modifier / 1e4
        });
      }
      return acc;
    }, []);
  }
  function buildSkillData(horse, raceParams, course, wholeCourse, parser, skillId, perspective, ignoreNullEffects = false) {
    if (!(skillId in skill_data_default)) {
      throw new Error("bad skill ID " + skillId);
    }
    const extra = Object.assign({ skillId }, raceParams);
    const alternatives = skill_data_default[skillId].alternatives;
    const triggers = [];
    for (let i = 0; i < alternatives.length; ++i) {
      const skill = alternatives[i];
      let full = new RegionList();
      wholeCourse.forEach((r) => full.push(r));
      if (skill.precondition) {
        const pre = parser.parse(parser.tokenize(skill.precondition));
        const preRegions = pre.apply(wholeCourse, course, horse, extra)[0];
        if (preRegions.length == 0) {
          continue;
        } else {
          const bounds = new Region(
            preRegions[0].start,
            wholeCourse[wholeCourse.length - 1].end
          );
          full = full.rmap((r) => r.intersect(bounds));
        }
      }
      const op = parser.parse(parser.tokenize(skill.condition));
      const [regions, extraCondition] = op.apply(full, course, horse, extra);
      if (regions.length == 0) {
        continue;
      }
      if (triggers.length > 0 && !/is_activate_other_skill_detail|is_used_skill_id/.test(skill.condition)) {
        continue;
      }
      const effects2 = buildSkillEffects(skill, perspective);
      if (effects2.length > 0 || ignoreNullEffects) {
        const rarity = skill_data_default[skillId].rarity;
        triggers.push({
          skillId,
          perspective,
          // for some reason 1*/2* uniques, 1*/2* upgraded to 3*, and naturally 3* uniques all have different rarity (3, 4, 5 respectively)
          rarity: rarity >= 3 && rarity <= 5 ? 3 : rarity,
          samplePolicy: op.samplePolicy,
          regions,
          extraCondition,
          effects: effects2
        });
      }
    }
    if (triggers.length > 0) return triggers;
    const effects = buildSkillEffects(alternatives[0], perspective);
    if (effects.length == 0 && !ignoreNullEffects) {
      return [];
    } else {
      const rarity = skill_data_default[skillId].rarity;
      const afterEnd = new RegionList();
      afterEnd.push(new Region(9999, 9999));
      return [
        {
          skillId,
          perspective,
          rarity: rarity >= 3 && rarity <= 5 ? 3 : rarity,
          samplePolicy: ImmediatePolicy,
          regions: afterEnd,
          extraCondition: (_) => false,
          effects
        }
      ];
    }
  }
  var conditionsWithActivateCountsAsRandom = Object.freeze(
    Object.assign({}, Conditions, {
      activate_count_all: random({
        filterGte(regions, n, course, _1, extra) {
          if (n == 7) {
            const rl = new RegionList();
            regions.forEach((r) => rl.push(new Region(r.start, r.start + 11)));
            return rl;
          }
          const bounds = new Region(
            Math.min(n / 23 - 0.2, 0.6) * course.distance,
            Math.min(n / 23 + 0.2, 1) * course.distance
          );
          return regions.rmap((r) => r.intersect(bounds));
        },
        filterLte(regions, n, course, _1, extra) {
          return new RegionList();
        }
      }),
      activate_count_end_after: random({
        filterGte(regions, _0, course, _1, extra) {
          const bounds = new Region(
            CourseHelpers.phaseStart(course.distance, 2),
            CourseHelpers.phaseEnd(course.distance, 3)
          );
          return regions.rmap((r) => r.intersect(bounds));
        }
      }),
      activate_count_heal: noopRandom,
      activate_count_later_half: random({
        filterGte(regions, _0, course, _1, extra) {
          const bounds = new Region(course.distance / 2, course.distance);
          return regions.rmap((r) => r.intersect(bounds));
        }
      }),
      activate_count_middle: random({
        filterGte(regions, n, course, _1, extra) {
          const start = CourseHelpers.phaseStart(course.distance, 1), end = CourseHelpers.phaseEnd(course.distance, 1);
          const bounds = new Region(start, start + n / 10 * (end - start));
          return regions.rmap((r) => r.intersect(bounds));
        }
      }),
      activate_count_start: immediate({
        // for 地固め
        filterGte(regions, _0, course, _1, extra) {
          const bounds = new Region(
            CourseHelpers.phaseStart(course.distance, 0),
            CourseHelpers.phaseEnd(course.distance, 0)
          );
          return regions.rmap((r) => r.intersect(bounds));
        }
      })
    })
  );
  var defaultParser = getParser();
  var acrParser = getParser(conditionsWithActivateCountsAsRandom);
  var RaceSolverBuilder = class _RaceSolverBuilder {
    constructor(nsamples) {
      this.nsamples = nsamples;
      this._course = null;
      this._raceParams = {
        mood: 2,
        groundCondition: 1 /* Good */,
        weather: 1 /* Sunny */,
        season: 1 /* Spring */,
        time: 2 /* Midday */,
        grade: 100 /* G1 */,
        popularity: 1
      };
      this._horse = null;
      this._pacer = null;
      this._pacerSkills = [];
      this._rng = new Rule30CARng(Math.floor(Math.random() * (-1 >>> 0)) >>> 0);
      this._parser = defaultParser;
      this._skills = [];
      this._samplePolicyOverride = /* @__PURE__ */ new Map();
      this._extraSkillHooks = [];
      this._onSkillActivate = null;
      this._onSkillDeactivate = null;
    }
    seed(seed) {
      this._rng = new Rule30CARng(seed);
      return this;
    }
    course(course) {
      if (typeof course == "number") {
        this._course = CourseHelpers.getCourse(course);
      } else {
        this._course = course;
      }
      return this;
    }
    mood(mood) {
      this._raceParams.mood = mood;
      return this;
    }
    ground(ground) {
      this._raceParams.groundCondition = parseGroundCondition(ground);
      return this;
    }
    weather(weather) {
      this._raceParams.weather = parseWeather(weather);
      return this;
    }
    season(season) {
      this._raceParams.season = parseSeason(season);
      return this;
    }
    time(time) {
      this._raceParams.time = parseTime(time);
      return this;
    }
    grade(grade) {
      this._raceParams.grade = parseGrade(grade);
      return this;
    }
    popularity(popularity) {
      this._raceParams.popularity = popularity;
      return this;
    }
    order(start, end) {
      this._raceParams.orderRange = [start, end];
      return this;
    }
    numUmas(n) {
      this._raceParams.numUmas = n;
      return this;
    }
    horse(horse) {
      this._horse = horse;
      return this;
    }
    pacer(horse) {
      this._pacer = horse;
      return this;
    }
    _isNige() {
      if (typeof this._horse.strategy == "string") {
        return this._horse.strategy.toUpperCase() == "NIGE" || this._horse.strategy.toUpperCase() == "OONIGE";
      } else {
        return this._horse.strategy == 1 /* Nige */ || this._horse.strategy == 5 /* Oonige */;
      }
    }
    useDefaultPacer(openingLegAccel = true) {
      if (this._isNige()) {
        return this;
      }
      this._pacer = Object.assign({}, this._horse, { strategy: "Nige" });
      if (openingLegAccel) {
        this._pacerSkills = [
          {
            skillId: "201601",
            perspective: 1 /* Self */,
            rarity: 1 /* White */,
            trigger: new Region(0, 100),
            extraCondition: (_) => true,
            effects: [
              { type: 31 /* Accel */, baseDuration: 3, modifier: 0.2 }
            ]
          },
          {
            skillId: "200532",
            perspective: 1 /* Self */,
            rarity: 1 /* White */,
            trigger: new Region(0, 100),
            extraCondition: (_) => true,
            effects: [
              { type: 31 /* Accel */, baseDuration: 1.2, modifier: 0.2 }
            ]
          }
        ];
      }
      return this;
    }
    withActivateCountsAsRandom() {
      this._parser = acrParser;
      return this;
    }
    // NB. must be called after horse and mood are set
    withAsiwotameru() {
      const baseDisplayedPower = this._horse.power * (1 + 0.02 * this._raceParams.mood);
      this._extraSkillHooks.push((skilldata, horse, course) => {
        const power = skilldata.reduce((acc, sd) => {
          const powerUp = sd.effects.find((ef) => ef.type == 3 /* PowerUp */);
          if (powerUp && sd.regions.length > 0 && sd.regions[0].start < 9999) {
            return acc + powerUp.modifier;
          } else {
            return acc;
          }
        }, baseDisplayedPower);
        if (power > 1200) {
          const spurtStart = new RegionList();
          spurtStart.push(
            new Region(
              CourseHelpers.phaseStart(course.distance, 2),
              course.distance
            )
          );
          skilldata.push({
            skillId: "asitame",
            perspective: 1 /* Self */,
            rarity: 1 /* White */,
            regions: spurtStart,
            samplePolicy: ImmediatePolicy,
            extraCondition: (_) => true,
            effects: [
              {
                type: 31 /* Accel */,
                baseDuration: 3 / (course.distance / 1e3),
                modifier: Asitame.calcApproximateModifier(
                  power,
                  horse.strategy,
                  course.distanceType
                )
              }
            ]
          });
        }
      });
      return this;
    }
    withStaminaSyoubu() {
      this._extraSkillHooks.push((skilldata, horse, course) => {
        const stamina = skilldata.reduce((acc, sd) => {
          const staminaUp = sd.effects.find(
            (ef) => ef.type == 2 /* StaminaUp */
          );
          if (staminaUp && sd.regions.length > 0 && sd.regions[0].start < 9999) {
            return acc + staminaUp.modifier;
          } else {
            return acc;
          }
        }, horse.rawStamina);
        if (stamina > 1200) {
          const spurtStart = new RegionList();
          spurtStart.push(
            new Region(
              CourseHelpers.phaseStart(course.distance, 2),
              course.distance
            )
          );
          skilldata.push({
            skillId: "staminasyoubu",
            perspective: 1 /* Self */,
            rarity: 1 /* White */,
            regions: spurtStart,
            samplePolicy: ImmediatePolicy,
            // TODO do current speed skills count toward reaching max speed or not?
            extraCondition: (s) => s.currentSpeed >= s.lastSpurtSpeed,
            effects: [
              {
                type: 27 /* TargetSpeed */,
                baseDuration: 9999,
                modifier: StaminaSyoubu.calcApproximateModifier(
                  stamina,
                  course.distance
                )
              }
            ]
          });
        }
      });
      return this;
    }
    addSkill(skillId, perspective = 1 /* Self */, samplePolicy) {
      this._skills.push({ id: skillId, p: perspective });
      if (samplePolicy != null) {
        this._samplePolicyOverride.set(skillId, samplePolicy);
      }
      return this;
    }
    onSkillActivate(cb) {
      this._onSkillActivate = cb;
      return this;
    }
    onSkillDeactivate(cb) {
      this._onSkillDeactivate = cb;
      return this;
    }
    fork() {
      const clone = new _RaceSolverBuilder(this.nsamples);
      clone._course = this._course;
      clone._raceParams = Object.assign({}, this._raceParams);
      clone._horse = this._horse;
      clone._pacer = this._pacer;
      clone._pacerSkills = this._pacerSkills.slice();
      clone._rng = new Rule30CARng(this._rng.lo, this._rng.hi);
      clone._parser = this._parser;
      clone._skills = this._skills.slice();
      clone._onSkillActivate = this._onSkillActivate;
      clone._onSkillDeactivate = this._onSkillDeactivate;
      clone._extraSkillHooks = this._extraSkillHooks.slice();
      return clone;
    }
    *build() {
      let horse = buildBaseStats(this._horse, this._raceParams.mood);
      let solverRng = new Rule30CARng(this._rng.int32());
      let pacerRng = new Rule30CARng(this._rng.int32());
      const pacerHorse = this._pacer ? buildAdjustedStats(
        buildBaseStats(this._pacer, this._raceParams.mood),
        this._course,
        this._raceParams.groundCondition
      ) : null;
      const wholeCourse = new RegionList();
      wholeCourse.push(new Region(0, this._course.distance));
      Object.freeze(wholeCourse);
      const makeSkill = buildSkillData.bind(
        null,
        horse,
        this._raceParams,
        this._course,
        wholeCourse,
        this._parser
      );
      const skilldata = this._skills.flatMap(({ id, p }) => makeSkill(id, p));
      this._extraSkillHooks.forEach((h) => h(skilldata, horse, this._course));
      const samplePolicies = skilldata.map(
        (sd) => this._samplePolicyOverride.get(sd.skillId) || sd.samplePolicy
      );
      const triggers = skilldata.map(
        (sd, index) => samplePolicies[index].sample(sd.regions, this.nsamples, this._rng)
      );
      horse = buildAdjustedStats(
        horse,
        this._course,
        this._raceParams.groundCondition
      );
      for (let i = 0; i < this.nsamples; ++i) {
        const skills = skilldata.map((sd, sdi) => ({
          skillId: sd.skillId,
          perspective: sd.perspective,
          rarity: sd.rarity,
          trigger: triggers[sdi][i % triggers[sdi].length],
          randomActivationRegions: samplePolicies[sdi] === ImmediatePolicy ? void 0 : sd.regions,
          extraCondition: sd.extraCondition,
          effects: sd.effects
        }));
        const backupPacerRng = new Rule30CARng(pacerRng.lo, pacerRng.hi);
        const backupSolverRng = new Rule30CARng(solverRng.lo, solverRng.hi);
        const pacer = pacerHorse ? new RaceSolver({
          horse: pacerHorse,
          course: this._course,
          hp: NoopHpPolicy,
          skills: this._pacerSkills,
          rng: pacerRng
        }) : null;
        const redo = yield new RaceSolver({
          horse,
          course: this._course,
          skills,
          pacer,
          hp: new GameHpPolicy(
            this._course,
            this._raceParams.groundCondition,
            new Rule30CARng(solverRng.int32())
          ),
          rng: solverRng,
          onSkillActivate: this._onSkillActivate,
          onSkillDeactivate: this._onSkillDeactivate
        });
        if (redo) {
          --i;
          pacerRng = backupPacerRng;
          solverRng = backupSolverRng;
        }
      }
    }
  };

  // src/sim.ts
  function normStrategy(s) {
    const k = String(s || "").trim().toUpperCase();
    if (k === "SENKO" || k === "SENKOU") return "SENKOU";
    if (k === "SASI" || k === "SASHI") return "SASHI";
    if (k === "OIKOMI") return "OIKOMI";
    if (k === "OONIGE") return "OONIGE";
    return "NIGE";
  }
  var DT = 1 / 60;
  var LANE_LOSS = {
    NIGE: 0,
    OONIGE: 0,
    SENKOU: 16e-4,
    SASHI: 36e-4,
    OIKOMI: 52e-4
  };
  var CHECKPOINT = 100;
  var MAX_TIME = 600;
  function orderRange(strategy, n) {
    const r = (f) => Math.max(1, Math.min(n, Math.round(n * f)));
    let lo;
    let hi;
    switch (strategy) {
      case "NIGE":
      case "OONIGE":
        lo = 1;
        hi = Math.max(2, r(0.18));
        break;
      case "SENKOU":
        lo = Math.max(1, r(0.15));
        hi = Math.max(3, r(0.4));
        break;
      case "SASHI":
        lo = Math.max(2, r(0.35));
        hi = Math.max(4, r(0.72));
        break;
      default:
        lo = Math.max(3, r(0.6));
        hi = n;
    }
    lo = Math.max(1, Math.min(n, lo));
    hi = Math.max(lo, Math.min(n, hi));
    return [lo, hi];
  }
  function runOne(cfg, u, course, n, seed) {
    const builder = new RaceSolverBuilder(1).seed(seed).course(cfg.courseId).mood(cfg.mood).ground(cfg.ground).weather(cfg.weather).season(cfg.season).numUmas(n).order(...orderRange(normStrategy(u.strategy), n)).horse({
      speed: u.speed,
      stamina: u.stamina,
      power: u.power,
      guts: u.guts,
      wisdom: u.wisdom,
      strategy: normStrategy(u.strategy),
      distanceAptitude: u.aptDistance,
      surfaceAptitude: u.aptSurface,
      strategyAptitude: u.aptStrategy
    });
    const activated = /* @__PURE__ */ new Set();
    builder.onSkillActivate((_st, id) => {
      if (id !== "kakari" && !id.startsWith("downhill")) activated.add(id);
    });
    for (const sid of u.skills) {
      if (!sid) continue;
      try {
        builder.addSkill(String(sid), 1 /* Self */);
      } catch {
      }
    }
    const strat = normStrategy(u.strategy);
    if (strat !== "NIGE" && strat !== "OONIGE") builder.useDefaultPacer();
    const solver = builder.build().next().value;
    const dist = course.distance;
    const speedCurve = [];
    const hpCurve = [];
    let nextMark = 0;
    let hpEmpty = false;
    let topSpeed = 0;
    let spurtSpeed = 0;
    let spurtSum = 0;
    let spurtN = 0;
    let t = 0;
    let k = 0;
    while (solver.pos < dist && t < MAX_TIME) {
      solver.step(DT);
      t += DT;
      k++;
      const spd = solver.currentSpeed;
      if (spd > topSpeed) topSpeed = spd;
      const remaining = dist - solver.pos;
      if (remaining <= dist / 3) {
        if (spd > spurtSpeed) spurtSpeed = spd;
        spurtSum += spd;
        spurtN++;
      }
      const hp = solver.hp.hp;
      if (hp <= 0) hpEmpty = true;
      while (solver.pos >= nextMark && nextMark <= dist) {
        speedCurve.push(+spd.toFixed(3));
        hpCurve.push(Math.max(0, Math.round(hp)));
        nextMark += CHECKPOINT;
      }
    }
    const over = Math.max(0, solver.pos - dist);
    let time = t - over / Math.max(0.5, solver.currentSpeed);
    if (cfg.laneLoss) {
      const avg = dist / Math.max(1e-3, time);
      time += dist * (LANE_LOSS[normStrategy(u.strategy)] || 0) / avg;
    }
    return {
      time,
      hpEmpty,
      hpLeft: Math.max(0, solver.hp.hp),
      topSpeed,
      spurtSpeed,
      spurtAvg: spurtN ? spurtSum / spurtN : 0,
      activated,
      speedCurve,
      hpCurve
    };
  }
  function runSim(cfg) {
    const started = Date.now();
    const course = CourseHelpers.getCourse(cfg.courseId);
    const n = cfg.umas.length;
    const N = Math.max(1, cfg.samples);
    const baseSeed = (cfg.seed ?? Math.floor(Math.random() * 1e9)) >>> 0;
    const races = [];
    const acc = cfg.umas.map(() => ({
      wins: 0,
      top3: 0,
      rankSum: 0,
      best: 999,
      worst: 0,
      timeSum: 0,
      bestTime: 1e9,
      marginSum: 0,
      hpEmpty: 0,
      hpLeftSum: 0,
      topSum: 0,
      spurtSum: 0,
      spurtAvgSum: 0,
      skillHits: /* @__PURE__ */ new Map(),
      speedCurve: [],
      hpCurve: []
    }));
    for (let s = 0; s < N; s++) {
      const outs = [];
      for (let i = 0; i < n; i++) {
        const seed = baseSeed + s * 7919 + i * 104729 >>> 0;
        outs.push(runOne(cfg, cfg.umas[i], course, n, seed));
      }
      const order = outs.map((o, i) => ({ i, t: o.time })).sort((a, b) => a.t - b.t);
      const winner = order[0].t;
      const ranks = new Array(n).fill(0);
      order.forEach((o, idx) => ranks[o.i] = idx + 1);
      races.push({ times: outs.map((o) => +o.time.toFixed(3)), ranks });
      for (let i = 0; i < n; i++) {
        const o = outs[i];
        const a = acc[i];
        const rank = ranks[i];
        if (rank === 1) a.wins++;
        if (rank <= 3) a.top3++;
        a.rankSum += rank;
        if (rank < a.best) a.best = rank;
        if (rank > a.worst) a.worst = rank;
        a.timeSum += o.time;
        if (o.time < a.bestTime) a.bestTime = o.time;
        a.marginSum += (o.time - winner) * Math.max(1, o.topSpeed) / 2.5;
        if (o.hpEmpty) a.hpEmpty++;
        a.hpLeftSum += o.hpLeft;
        a.topSum += o.topSpeed;
        a.spurtSum += o.spurtSpeed;
        a.spurtAvgSum += o.spurtAvg;
        o.activated.forEach((id) => a.skillHits.set(id, (a.skillHits.get(id) || 0) + 1));
        if (a.speedCurve.length === 0) {
          a.speedCurve = o.speedCurve;
          a.hpCurve = o.hpCurve;
        }
      }
    }
    const umas = cfg.umas.map((u, i) => {
      const a = acc[i];
      const counts = /* @__PURE__ */ new Map();
      for (const sid of u.skills) counts.set(sid, 0);
      a.skillHits.forEach((v, k) => counts.set(k, v));
      return {
        name: u.name,
        winRate: a.wins / N,
        top3Rate: a.top3 / N,
        avgRank: a.rankSum / N,
        bestRank: a.best,
        worstRank: a.worst,
        avgTime: a.timeSum / N,
        bestTime: a.bestTime,
        avgMargin: a.marginSum / N,
        hpEmptyRate: a.hpEmpty / N,
        avgHpLeft: a.hpLeftSum / N,
        avgTopSpeed: a.topSum / N,
        avgSpurtSpeed: a.spurtSum / N,
        avgSpurtAvg: a.spurtAvgSum / N,
        skillRates: [...counts.entries()].map(([id, c]) => ({
          id,
          count: c,
          rate: c / N
        })),
        speedCurve: a.speedCurve,
        hpCurve: a.hpCurve
      };
    });
    return {
      courseId: cfg.courseId,
      distance: course.distance,
      races,
      umas,
      elapsedMs: Date.now() - started
    };
  }
  function listCourses() {
    const out = [];
    for (let id = 1e4; id < 12e3; id++) {
      let c;
      try {
        c = CourseHelpers.getCourse(id);
      } catch {
        continue;
      }
      if (!c || !c.distance) continue;
      out.push({
        id,
        distance: c.distance,
        surface: c.surface,
        track: c.raceTrackId,
        turn: c.turn,
        course: c.course,
        laneMax: c.laneMax,
        corners: (c.corners || []).length,
        upSlopes: (c.slopes || []).filter((s) => s.slope > 0).length,
        downSlopes: (c.slopes || []).filter((s) => s.slope < 0).length
      });
    }
    return out;
  }
  function courseGeometry(courseId) {
    const c = CourseHelpers.getCourse(courseId);
    return {
      distance: c.distance,
      corners: c.corners || [],
      slopes: c.slopes || [],
      straights: c.straights || []
    };
  }
  function runRaceOnce(cfg, seed) {
    const course = CourseHelpers.getCourse(cfg.courseId);
    const n = cfg.umas.length;
    const outs = cfg.umas.map(
      (u, i) => runOne(cfg, u, course, n, seed * 7919 + i * 104729 >>> 0)
    );
    const jitter = (i) => {
      let x = (Math.imul(seed ^ 2654435769, 2246822507) ^ Math.imul(i + 1, 3266489909)) >>> 0;
      x ^= x >>> 15;
      x = Math.imul(x, 625341585) >>> 0;
      x ^= x >>> 13;
      return (x % 1e4 / 1e4 - 0.5) * 0.08;
    };
    const order = outs.map((o, i) => ({ i, t: o.time + jitter(i) })).sort((a, b) => a.t - b.t);
    const ranks = new Array(n).fill(0);
    order.forEach((o, idx) => ranks[o.i] = idx + 1);
    return {
      distance: course.distance,
      times: outs.map((o) => o.time),
      ranks,
      detail: outs.map((o) => ({
        hpEmpty: o.hpEmpty,
        hpLeft: o.hpLeft,
        top: o.topSpeed,
        spurt: o.spurtSpeed,
        spurtAvg: o.spurtAvg,
        act: [...o.activated],
        speedCurve: o.speedCurve,
        hpCurve: o.hpCurve
      }))
    };
  }
  return __toCommonJS(sim_exports);
})();
