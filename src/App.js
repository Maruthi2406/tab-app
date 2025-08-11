import { useState } from 'react';
import './App.css';
import Tab from './Tab';
import Desc from './Desc';
import Hello from './Hello';

function App() {
  const [tabsData, setTabsData] = useState([
    { title: 'tab 1', description: 'tab1 description' },
    { title: 'tab 2', description: 'tab2 description' },
    { title: 'tab 3', description: 'tab3 description' }
  ]);

  const[currentTab, setcurrentTab]=useState(3)
  const description=tabsData[currentTab-1].description
  
function onTabSelected(index) {
setcurrentTab(index+1);
  }

console.log(setTabsData)

  return (
    <div className="tabs">
      <div className="tab-headings">
        {tabsData.map((tab, index) => (
          <Tab tab={tab} key={tab.title} index={index} currentTab={currentTab-1} onTabSelected={onTabSelected}/>
        ))}
      </div>
      <Desc>
      <div> {description}</div>
      <p>Hello world </p>
      <Hello />
  </Desc>
    </div>
  );
}

export default App;