const { Command } = require('commander');

/** Reads the options of the command line with a new `Command` of `commander`, so that no call adds an option to another. */
const options = (argv) => {
  const program = new Command();
  program.option('-n, --name <name>', 'who to greet', 'world');
  program.parse(argv);
  return program.opts();
};

module.exports = { options };
