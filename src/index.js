const { default: chalk } = require('chalk'); // colours for the terminal
const createDebug = require('debug');
const chunk = require('lodash/chunk');
const { marked } = require('marked');
const ms = require('ms');
const pc = require('picocolors');
const semver = require('semver');
const { SEMVER_SPEC_VERSION } = require('semver/semver.js');
const uuidv4 = require('uuid/v4');
const v = require('valibot');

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

/** A message marked as a warning, for a terminal. */
const warning = (message) => chalk.yellow(message);

/** The names of the styles a message can be given, for a help text. */
const styles = () => Object.keys(pc).filter((name) => typeof pc[name] === 'function' && name !== 'createColors').sort();

/** What a name has to be: a string of at least three characters. */
const Name = v.string([v.minLength(3)]);

/** Whether a value can be used as a name. */
const isName = (value) => v.safeParse(Name, value).success;

/** A help text written in Markdown as HTML. Each heading gets an anchor, so that one help text can link into another. */
const help = (text) => marked.parse(text, { headerIds: true, headerPrefix: 'help-' });

module.exports = { newId, isNewer, specVersion, pages, milliseconds, success, warning, styles, isName, help };
