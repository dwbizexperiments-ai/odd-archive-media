window.GALLERY_ITEMS = [
  ['SEDAN', () => K.veh.car(0x2e6ab0, 'sedan'), 'day', 30, 12, 1.6], ['POLICE', () => K.veh.car(0, 'police'), 'day', 30, 12, 1.6], ['HST', () => K.veh.train(['hstEnd', 'hst']), 'day', 30, 10, 2.2], ['STEAM', () => K.veh.train(['steam', 'tender']), 'day', 30, 10, 1.6],
  ['AIRLINER', () => K.veh.airliner('narrow'), 'day', 30, 14, 1.5], ['JUMBO', () => K.veh.airliner('jumbo', {tail: 0x1f3a6a}), 'day', 150, 14, 1.5], ['CONTAINER', () => K.veh.ship('container'), 'day', 30, 14, 2.4], ['CRUISE', () => K.veh.ship('cruise'), 'day', 30, 10, 2.4],
  ['LINER', () => K.veh.ship('liner'), 'day', 30, 8, 2.4], ['WARSHIP', () => K.veh.ship('warship'), 'day', 30, 12, 2.2], ['CARRIER', () => K.veh.ship('carrier'), 'day', 30, 14, 2.2], ['SUBMARINE', () => K.veh.submarine(), 'day', 30, 10, 2.2],
];
