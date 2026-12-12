let store = {};

const get = (key) => store[key];
const set = (key, value) => { store[key] = value; };
const remove = (key) => { delete store[key]; };
const clear = () => { store = {}; };

module.exports = { get, set, remove, clear };
