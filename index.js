const states = require('./data/india-36-states-land-record-portals.json');
const units = require('./data/india-agricultural-land-units-conversion.json');
const rfctlarr = require('./data/rfctlarr-2013-rural-multiplier-solatium.json');
const row = require('./data/transmission-row-compensation-guidelines.json');
const orchards = require('./data/orchard-plantation-valuation-parameters.json');
const services = require('./data/agriland-33-valuation-services-directory.json');

module.exports = {
  states,
  units,
  rfctlarr,
  row,
  orchards,
  services,
  getStateLandRecord(name) {
    return states.find(s => s.state.toLowerCase().includes(String(name).toLowerCase())) || null;
  },
  convertToSqFt(value, unitName) {
    const u = units.find(x => x.unit.toLowerCase().includes(String(unitName).toLowerCase()));
    return u ? Number(value) * u.sqft : null;
  }
};
