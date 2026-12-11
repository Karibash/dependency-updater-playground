const dayjs = require('dayjs');
const React = require('react');
const { createRoot } = require('react-dom/client');
const { parse } = require('yaml');

/** Shows a message in an element of the page, with the day it was shown on. */
const mount = (message, container) => {
  const element = React.createElement('p', { title: dayjs().format('YYYY-MM-DD') }, message);
  const root = createRoot(container);
  root.render(element);
  return () => root.unmount();
};

/** The messages of a page, as its configuration in YAML lists them. */
const messages = (configuration) => parse(configuration).messages ?? [];

module.exports = { mount, messages };
