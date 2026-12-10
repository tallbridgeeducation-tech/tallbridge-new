import Page from './pages/AccountPage.jsx';
import { renderPage } from './renderPage.jsx';

await renderPage(Page, [
  () => import('./behavior/language.js'),
  () => import('./behavior/account.js'),
  () => import('./behavior/lizzy.js'),
]);
