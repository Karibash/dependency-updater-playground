const { program } = require('commander');

/** Reads the options of the command line with the command that `commander` exports. */
const options = (argv) => {
  program.option('-n, --name <name>', 'who to greet', 'world');
  program.parse(argv);
  return program.opts();
};

module.exports = { options };
