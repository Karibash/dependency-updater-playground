const createDebug = require('debug');
const chunk = require('lodash/chunk');
const ms = require('ms');
const semver = require('semver');
const { v4: uuidv4 } = require('uuid');

const debug = createDebug('playground');

/** A new random identifier. */
const newId = () => {
  const id = uuidv4();
  debug('created %s', id);
  return id;
};

/** Whether version `a` is newer than version `b`. */
const isNewer = (a, b) => semver.gt(a, b);

/** Splits a list into pages of `size` items. */
const pages = (items, size) => chunk(items, size);

/** The number of milliseconds a duration such as `2h` stands for. */
const milliseconds = (duration) => ms(duration);

module.exports = { newId, isNewer, pages, milliseconds };
