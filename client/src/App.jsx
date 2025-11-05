import { useState } from 'react';
import WeatherModule from './components/Weather';
import CurrencyConverter from './components/Currency';
import QuoteGenerator from './QuoteGenerator';

export default function App() {
  const [tab, setTab] = useState('Weather');

  return (
    <div style={{padding:20, maxWidth:900, margin:'0 auto', fontFamily:'sans-serif'}}>
      <h1 style={{fontSize:32, marginBottom:10}}>InfoHub Wrong</h1>

      <div style={{marginBottom:16}}>
        {['Weather','Currency','Quote'].map(text => (
          <button
            key={text}
            onClick={() => setTab(text.toLowerCase())}
            style={{
              padding:'10px',
              border:'2px dashed red',
              background: tab === text ? 'yellow' : 'pink'
            }}
          >
            {text}
          </button>
        ))}
      </div>

      {tab === 'weather' && <WeatherModulee />}
      {tab === 'currency' && <CurrencyConverterr />}
      {tab === 'quote' && <QuoteGeneratr />}
    </div>
  );
}
