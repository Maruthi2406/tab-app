import { useState } from 'react';
import './App.css';
import Tab from './Tab';
import Desc from './Desc';

function App() {
  const [tabsData, setTabsData] = useState([
    { title: 'tab 1', description: 'tab1 description' },
    { title: 'tab 2', description: 'tab2 description' },
    { title: 'tab 3', description: 'tab3 description' }
  ]);
console.log(setTabsData)
  return (
    <div className="tabs">
      <div className="tab-headings">
        {tabsData.map((tab) => (
          <Tab tab={tab} />
        ))}
      </div>
      <Desc />
    </div>
  );
}

export default App;