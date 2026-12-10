import Page from './pages/BusinessPage.jsx';
import { renderPage } from './renderPage.jsx';

await renderPage(Page, [
  () => import('./behavior/language.js'),
  () => import('./behavior/tabs.js'),
  () => import('./behavior/lizzy.js'),
  () => import('./behavior/navigation.js'),
]);
