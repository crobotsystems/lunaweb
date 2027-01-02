import {StrictMode} from 'react';
import {createRoot,hydrateRoot} from 'react-dom/client';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/figtree';
import App from './App.jsx';
import './styles.css';

const root=document.getElementById('root');
const app=<StrictMode><App lang={document.documentElement.lang}/></StrictMode>;
root.firstElementChild?hydrateRoot(root,app):createRoot(root).render(app);
