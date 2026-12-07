import React from 'react';
import './Taskbar.css';

import startIcon from '../assets/icons/applications/start.ico';
import searchIcon from '../assets/icons/applications/search.ico';
import widgetsIcon from '../assets/icons/applications/weather.ico';
import edgeIcon from '../assets/icons/applications/edge.ico';
import explorerIcon from '../assets/icons/folders/explorer.ico';
import storeIcon from '../assets/icons/applications/store.ico';
import mailIcon from '../assets/icons/applications/mail.ico';

// System Tray Icons
import wifiIcon from '../assets/icons/taskbar/wifi.ico';
import volumeIcon from '../assets/icons/taskbar/sound.ico';
// import batteryIcon from '../assets/icons/devices/battery.ico';

const Taskbar: React.FC = () => {
    const [time, setTime] = React.useState(new Date());

    React.useEffect(() => {
        const interval = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(interval);
    }, []);

    const formatTime = (date: Date) => {
        return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    };

    const formatDate = (date: Date) => {
        return date.toLocaleDateString([], { month: 'numeric', day: 'numeric', year: 'numeric' });
    };

    return (
        <div className="taskbar">
            <div className="taskbar-icons">
                <div className="taskbar-icon start-button" title="Start">
                    <img src={startIcon} alt="Start" />
                </div>
                <div className="taskbar-icon search-button" title="Search">
                    <img src={searchIcon} alt="Search" />
                </div>
                <div className="taskbar-icon" title="Widgets">
                    <img src={widgetsIcon} alt="Widgets" />
                </div>
                <div className="taskbar-icon" title="Edge">
                    <img src={edgeIcon} alt="Edge" />
                </div>
                <div className="taskbar-icon" title="Explorer">
                    <img src={explorerIcon} alt="Explorer" />
                </div>
                <div className="taskbar-icon" title="Store">
                    <img src={storeIcon} alt="Store" />
                </div>
                <div className="taskbar-icon" title="Mail">
                    <img src={mailIcon} alt="Mail" />
                </div>
            </div>

            <div className="system-tray">
                <div className="tray-icons">
                    <img src={wifiIcon} alt="WiFi" className="tray-icon" />
                    <img src={volumeIcon} alt="Volume" className="tray-icon" />
                    {/* <img src={batteryIcon} alt="Battery" className="tray-icon" /> */}
                </div>
                <div className="clock" title={time.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}>
                    <div className="time">{formatTime(time)}</div>
                    <div className="date">{formatDate(time)}</div>
                </div>
            </div>
        </div>
    );
};

export default Taskbar;
