import {renderToString} from 'react-dom/server';
import App from './App.jsx';
export {content,SITE_URL,EMAIL} from './content.js';
export const render=lang=>renderToString(<App lang={lang}/>);
