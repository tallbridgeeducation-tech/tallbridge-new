import Page from './pages/IndexPage.jsx';
import { renderPage } from './renderPage.jsx';

await renderPage(Page, [
  () => import('./behavior/language.js'),
  () => import('./behavior/hero.js'),
  () => import('./behavior/lizzy.js'),
  () => import('./behavior/navigation.js'),
]);
