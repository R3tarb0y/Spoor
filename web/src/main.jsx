import React,{useLayoutEffect} from 'react';
import {createRoot} from 'react-dom/client';
import './encore/base.css';
import './encore/site.css';
import './encore/live.css';
import './encore/record.css';
import './encore/swipe.css';
import './encore/integration.css';
import './encore/chaosMode.css';
import Encore from './encore/Encore.jsx';
import {mountEncore} from './encore/runtime.js';
function App(){useLayoutEffect(()=>{mountEncore()},[]);return <Encore/>}
createRoot(document.getElementById('root')).render(<App/>);
