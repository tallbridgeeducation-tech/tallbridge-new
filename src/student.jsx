import Page from './pages/StudentPage.jsx';
import { renderPage } from './renderPage.jsx';

await renderPage(Page, [
  () => import('./behavior/student.js'),
  () => import('./behavior/lizzy.js'),
]);
