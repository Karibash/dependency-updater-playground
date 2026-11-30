# dependency-updater-playground

A repository to try the [dependency-updater](https://github.com/praha-inc/claude-marketplace/pull/33) plugin on.

It holds a small package whose dependencies are out of date on purpose, a test suite, and a Renovate configuration that groups updates by type. One of the updates breaks the tests, so that moving it to a pull request of its own can be tried.

The pull requests here are opened by the plugin, not by the Renovate app.
