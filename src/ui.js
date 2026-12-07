const dayjs = require('dayjs');
const React = require('react');
const ReactDOM = require('react-dom');
const { parse } = require('yaml');

/** Shows a message in an element of the page, with the day it was shown on. */
const mount = (message, container) => {
  const element = React.createElement('p', { title: dayjs().format('YYYY-MM-DD') }, message);
  ReactDOM.render(element, container);
  return () => ReactDOM.unmountComponentAtNode(container);
};

/** The messages of a page, as its configuration in YAML lists them. */
const messages = (configuration) => parse(configuration).messages ?? [];

module.exports = { mount, messages };
