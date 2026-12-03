import type { Localized } from '../i18n';
import type { CaseStudy } from '../lib/case-study';
import arManaus from './ar-manaus-project';
import cabral3dlab from './cabral3dlab-project';
import clickmax from './clickmax-project';
import librascode from './librascode-project';
import nimrod from './nimrod-project';
import reparecar from './reparecar-project';
import routes from './routes-project';
import sidiaAutomation from './sidia-automation-project';

/** Estudos de caso por slug da rota: /projects/<slug> e /en/projects/<slug>. */
export const caseStudies: Record<string, Localized<CaseStudy>> = {
  'ar-manaus-project': arManaus,
  'cabral3dlab-project': cabral3dlab,
  'clickmax-project': clickmax,
  'librascode-project': librascode,
  'nimrod-project': nimrod,
  'reparecar-project': reparecar,
  'routes-project': routes,
  'sidia-automation-project': sidiaAutomation,
};
