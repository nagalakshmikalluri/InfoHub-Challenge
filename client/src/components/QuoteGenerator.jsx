import { useState } from 'react';
import axios from 'axios';

export default function QuoteGenerator(){
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');

  const getQuote = async () => {
    setLoading(true); setErr(''); setQuote(null);
    try {
      const resp = await axios.get('/api/quote');
      setQuote(resp.data);
    } catch (e) {
      setErr('Could not fetch quote');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button onClick={getQuote} style={{padding:'8px 12px', marginBottom:12}}>Get Quote</button>
      {loading && <div>Loading...</div>}
      {err && <div style={{color:'red'}}>{err}</div>}
      {quote && (
        <div style={{border:'1px solid #eee', padding:12, borderRadius:6}}>
          <blockquote style={{margin:0}}>"{quote.text}"</blockquote>
          <small>- {quote.author || 'Unknown'}</small>
        </div>
      )}
    </div>
  );
}
