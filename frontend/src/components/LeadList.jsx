import React, { useEffect, useState } from 'react';
import axios from 'axios';

const LeadList = ({ refreshTrigger }) => {
  const [leads, setLeads] = useState([]);
  const [searchTerm, setSearchTerm] = useState(''); // New state for search

  const fetchLeads = async () => {
    try {
      const response = await axios.get('http://localhost:5000/leads');
      setLeads(response.data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchLeads(); }, [refreshTrigger]);

  // FILTER LOGIC
  const filteredLeads = leads.filter(lead => 
    lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lead.phone.includes(searchTerm)
  );

  const updateStatus = async (id, status) => {
    await axios.put(`http://localhost:5000/leads/${id}`, { status });
    fetchLeads();
  };

  const deleteLead = async (id) => {
    if (window.confirm("Delete this lead?")) {
      await axios.delete(`http://localhost:5000/leads/${id}`);
      fetchLeads();
    }
  };

  return (
    <div style={listStyles.card}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h3 style={{ margin: 0, color: '#333' }}>Recent Leads</h3>
        
        {/* SEARCH INPUT */}
        <input 
          type="text" 
          placeholder="Search by name or phone..." 
          style={listStyles.searchInput}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <table style={listStyles.table}>
        <thead>
          <tr style={listStyles.headerRow}>
            <th style={listStyles.th}>Name</th>
            <th style={listStyles.th}>Source</th>
            <th style={listStyles.th}>Status</th>
            <th style={listStyles.th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredLeads.map((lead) => ( // Use filteredLeads here instead of leads
            <tr key={lead.id} style={listStyles.row}>
              <td style={listStyles.td}>{lead.name}</td>
              <td style={listStyles.td}>{lead.phone}</td>
              <td style={listStyles.td}>{lead.source}</td>
              <td style={listStyles.td}>
                <select 
                  style={listStyles.select}
                  value={lead.status} 
                  onChange={(e) => updateStatus(lead.id, e.target.value)}
                >
                  <option value="Interested">Interested</option>
                  <option value="Not Interested">Not Interested</option>
                  <option value="Converted">Converted</option>
                </select>
              </td>
              <td style={listStyles.td}>
                <button onClick={() => deleteLead(lead.id)} style={listStyles.deleteBtn}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const listStyles = {
  card: { backgroundColor: 'white', padding: '30px', borderRadius: '15px', boxShadow: '0 10px 25px rgba(0,0,0,0.05)', maxWidth: '900px', margin: '20px auto' },
  searchInput: { padding: '8px 15px', borderRadius: '20px', border: '1px solid #e2e8f0', outline: 'none', width: '250px', fontSize: '14px' },
  table: { width: '100%', borderCollapse: 'collapse' },
  headerRow: { borderBottom: '2px solid #f8f9fa' },
  th: { textAlign: 'left', padding: '15px', color: '#888', fontSize: '12px', fontWeight: '600', textTransform: 'uppercase' },
  row: { borderBottom: '1px solid #f8f9fa' },
  td: { padding: '15px', fontSize: '14px', color: '#444' },
  select: { padding: '6px 10px', borderRadius: '5px', border: '1px solid #ddd', outline: 'none' },
  deleteBtn: { backgroundColor: 'transparent', color: '#ff4d4d', border: 'none', cursor: 'pointer', fontWeight: '600' }
};

export default LeadList;