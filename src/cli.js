const commander = require('commander');

/** Reads the options of the command line with the command that `commander` exports. */
const options = (argv) => {
  commander.option('-n, --name <name>', 'who to greet', 'world');
  commander.parse(argv);
  return commander.opts();
};

module.exports = { options };
