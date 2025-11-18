import React  from 'react';
import Welcome from './components/Welcome';
import ShowHideText from './components/ShowHideText';
import './App.css'
import CounterClass from './components/CounterClass';
import ClockClass from './components/ClockClass';

function App() {
  return(
    <div>
      <Welcome/>
      <ShowHideText/>
      <CounterClass/>
      <ClockClass/>
    </div>
  );
}

export default App;
