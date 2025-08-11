export default function Tab({ tab, index, onTabSelected, currentTab }) {
  return <div 
  className={`headings ${index===currentTab}?"active": ""}`}
  onClick={()=>onTabSelected(index)}>{tab.title}</div>;
}