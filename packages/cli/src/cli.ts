#!/usr/bin/env node
import { main } from './main';

process.exitCode = main(process.argv.slice(2), {
  log: (text) => console.log(text),
  error: (text) => console.error(text),
});
