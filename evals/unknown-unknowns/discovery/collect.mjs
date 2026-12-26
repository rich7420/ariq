// Explicit live collection only. Use a fresh private journal or resume that exact directory.
import {collect} from '../shortlist/collect.mjs';
import {study} from './study.mjs';

if (process.argv.length !== 3) throw Error('usage: node --experimental-transform-types collect.mjs <journal-directory>');
await collect(process.argv[2], study());
