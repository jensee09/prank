import { existsSync } from 'node:fs';
import examples from './examples-data';

// Checked while the site is built.
export default function readyExamples() {
  return examples.filter(([name]) => existsSync(`public/samples/${name}.jpg`));
}
