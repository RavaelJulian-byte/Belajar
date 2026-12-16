import type { CourseData } from '../types/course';
import pemdasData from './matkul/pemdas.json';
import aokData from './matkul/aok.json';
import kalkulusData from './matkul/kalkulus.json';
import pkkData from './matkul/pkk.json';
import rplData from './matkul/rpl.json';
import statprobData from './matkul/statprob.json';
import agamaData from './matkul/agama.json';

export const COURSES: CourseData[] = [
  pemdasData as CourseData,
  aokData as CourseData,
  kalkulusData as CourseData,
  pkkData as CourseData,
  rplData as CourseData,
  statprobData as CourseData,
  agamaData as CourseData
];
