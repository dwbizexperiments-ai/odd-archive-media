window.GALLERY_ITEMS = [
  ['SEDAN', () => K.veh.car(0x2e6ab0, 'sedan')], ['SUV', () => K.veh.car(0x3a3d40, 'suv')], ['TAXI', () => K.veh.car(0, 'taxi')], ['VAN', () => K.veh.car(0xf0efea, 'van')],
  ['BUS', () => K.veh.bus()], ['SEMI TRUCK', () => K.veh.truck('semi')], ['TANKER TRUCK', () => K.veh.truck('tanker', 0x2a5a8a)], ['DUMP TRUCK', () => K.veh.truck('dump', 0xe0a020)],
  ['DIESEL LOCO', () => K.veh.railcar('loco')], ['PASSENGER CAR', () => K.veh.railcar('passenger')], ['HIGH-SPEED', () => K.veh.train(['hstEnd', 'hst'])], ['STEAM', () => K.veh.train(['steam', 'tender'])],
  ['FREIGHT', () => { const t = K.veh.train(['loco', 'boxcar', 'hopper', 'tank', 'container']); const c = new THREE.LineCurve3(K.V(-60, 0, 0), K.V(60, 0, 0)); t.userData.place(c, 120); return t; }],
  ['AIRLINER', () => K.veh.airliner('narrow')], ['WIDEBODY', () => K.veh.airliner('wide', {tail: 0xc8352a, stripe: 0xc8352a})], ['JUMBO', () => K.veh.airliner('jumbo', {tail: 0x1f3a6a})],
  ['PROP PLANE', () => K.veh.propPlane()], ['HELICOPTER', () => K.veh.helicopter()],
  ['CONTAINER SHIP', () => K.veh.ship('container'), 'day'], ['TANKER', () => K.veh.ship('tanker'), 'day'], ['CRUISE', () => K.veh.ship('cruise'), 'day'], ['FERRY', () => K.veh.ship('ferry'), 'day'],
  ['TUG', () => K.veh.ship('tug'), 'day'], ['LINER', () => K.veh.ship('liner'), 'day'], ['CLIPPER', () => K.veh.ship('clipper'), 'day'], ['WARSHIP', () => K.veh.ship('warship'), 'day'], ['CARRIER', () => K.veh.ship('carrier'), 'day'],
  ['FISHING', () => K.veh.ship('fishing'), 'day'], ['YACHT', () => K.veh.ship('yacht'), 'day'],
  ['SUBMARINE', () => K.veh.submarine()], ['SUB X-RAY', () => { const s = K.veh.submarine({internals: true}); K.xray(s, 1); return s; }, 'xray'],
  ['SATURN', () => K.veh.rocket('saturn'), 'day', 35, 10, 0.9], ['MODERN ROCKET', () => K.veh.rocket('modern'), 'day', 35, 10, 0.9],
];
