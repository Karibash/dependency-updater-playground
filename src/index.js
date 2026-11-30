const chalk = require('chalk'); // colours for the terminal
const createDebug = require('debug');
const chunk = require('lodash/chunk');
const ms = require('ms');
const semver = require('semver');
const { SEMVER_SPEC_VERSION } = require('semver/semver.js');
const uuidv4 = require('uuid/v4');

const debug = createDebug('playground');

/** A new random identifier. */
const newId = () => {
  const id = uuidv4();
  debug('created %s', id);
  return id;
};

/** Whether version `a` is newer than version `b`. */
const isNewer = (a, b) => semver.gt(a, b);

/** The version of the Semantic Versioning specification that versions are compared by. */
const specVersion = () => SEMVER_SPEC_VERSION;

/** Splits a list into pages of `size` items. */
const pages = (items, size) => chunk(items, size);

/** The number of milliseconds a duration such as `2h` stands for. */
const milliseconds = (duration) => ms(duration);

/** A message marked as a success, for a terminal. */
const success = (message) => chalk.green(message);

module.exports = { newId, isNewer, specVersion, pages, milliseconds, success };
