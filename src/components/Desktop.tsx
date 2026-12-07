import React from 'react';
import Taskbar from './Taskbar';
import './Desktop.css';

const Desktop: React.FC = () => {
    return (
        <div className="desktop">
            <Taskbar />
        </div>
    );
};

export default Desktop;
