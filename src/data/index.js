import reactQuestions from './reactQuestions.js';
import javaQuestions from './javaQuestions.js';
import javascriptQuestions from './javascriptQuestions.js';
import dbmsQuestions from './dbmsQuestions.js';
import htmlcssQuestions from './htmlcssQuestions.js';
import aptitudeQuestions from './aptitudeQuestions.js';

/** All interview questions combined */
export const allQuestions = [
  ...reactQuestions,
  ...javaQuestions,
  ...javascriptQuestions,
  ...dbmsQuestions,
  ...htmlcssQuestions,
  ...aptitudeQuestions,
];

export const categories = [
  'All',
  'React',
  'Java',
  'JavaScript',
  'DBMS',
  'HTML/CSS',
  'Aptitude',
];

export const difficulties = ['All', 'Easy', 'Medium', 'Hard'];

export {
  reactQuestions,
  javaQuestions,
  javascriptQuestions,
  dbmsQuestions,
  htmlcssQuestions,
  aptitudeQuestions,
};
