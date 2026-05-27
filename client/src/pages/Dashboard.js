import React, { useEffect, useState } from 'react';

const STAGES = ["SAVED", "APPLIED", "OA", "SCREEN", "TECH", "HM", "OFFER", "REJECT"];

export default function Dashboard() {
  const [apps, setApps] = useState([]);
  const [companyName, setCompanyName] = useState('');
  const [roleTitle, setRoleTitle] = useState('');

  const fetchApps = async () => {
    const token = localStorage.getItem('token');
    const res = await fetch('http://localhost:3001/api/applications', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (res.ok) setApps(await res.json());
  };

  const handleAddApp = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    const res = await fetch('http://localhost:3001/api/applications', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ companyName, roleTitle, stage: 'SAVED' })
    });
    if (res.ok) {
      setCompanyName('');
      setRoleTitle('');
      fetchApps();
    }
  };

  const updateStage = async (id, stage) => {
    const token = localStorage.getItem('token');
    await fetch(`http://localhost:3001/api/applications/${id}/stage`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ stage })
    });
    fetchApps();
  };

  useEffect(() => { fetchApps(); }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', background: '#F3F4F6', minHeight: '100vh' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <h2>📊 Application Tracking Pipeline</h2>
        <button onClick={() => { localStorage.clear(); window.location.reload(); }} style={{ padding: '5px 10px', background: '#EF4444', color: 'white', border: 'none', borderRadius: '4px' }}>Logout</button>
      </header>

      <form onSubmit={handleAddApp} style={{ background: '#white', padding: '15px', borderRadius: '8px', marginBottom: '30px', display: 'flex', gap: '15px', alignItems: 'flex-end', backgroundColor: '#fff', border: '1px solid #e5e7eb' }}>
        <div>
          <label style={{ fontSize: '12px', fontWeight: 'bold' }}>Company Name</label>
          <input type="text" required style={{ display: 'block', padding: '6px', marginTop: '5px' }} value={companyName} onChange={e => setCompanyName(e.target.value)} />
        </div>
        <div>
          <label style={{ fontSize: '12px', fontWeight: 'bold' }}>Role Title</label>
          <input type="text" required style={{ display: 'block', padding: '6px', marginTop: '5px' }} value={roleTitle} onChange={e => setRoleTitle(e.target.value)} />
        </div>
        <button type="submit" style={{ padding: '8px 15px', background: '#10B981', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Add Entry</button>
      </form>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '15px' }}>
        {STAGES.map(stage => (
          <div key={stage} style={{ background: '#E5E7EB', padding: '10px', borderRadius: '8px', minHeight: '300px' }}>
            <h4 style={{ margin: '0 0 10px 0', borderBottom: '2px solid #D1D5DB', paddingBottom: '5px' }}>{stage} ({apps.filter(a => a.stage === stage).length})</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {apps.filter(a => a.stage === stage).map(app => (
                <div key={app._id} style={{ background: '#fff', padding: '10px', borderRadius: '6px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                  <strong style={{ fontSize: '14px' }}>{app.roleTitle}</strong>
                  <div style={{ fontSize: '12px', color: '#6B7280', marginBottom: '8px' }}>{app.companyName}</div>
                  
                  <select value={app.stage} onChange={(e) => updateStage(app._id, e.target.value)} style={{ width: '100%', fontSize: '11px', padding: '2px' }}>
                    {STAGES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}