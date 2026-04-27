import React, { useState } from 'react';
import axios from 'axios';

const LeadForm = ({ onLeadAdded }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [source, setSource] = useState('Call');

 const handleSubmit = async (e) => {
    if (e) e.preventDefault(); // Prevent refresh if called from a form

    // --- MANUAL VALIDATION ---
    if (!name.trim() || !phone.trim()) {
      alert("Please fill in both the Name and Phone Number.");
      return; // Stop the function here
    }

    try {
      await axios.post('http://localhost:5000/leads', { name, phone, source });
      setName(''); 
      setPhone('');
      onLeadAdded();
      alert("Lead Registered Successfully!");
    } catch (err) {
      console.error(err);
      alert("Error saving lead.");
    }
  };

  return (
    <div style={styles.container}>
      {/* Left Section: General Info */}
      <div style={styles.leftSection}>
        <h2 style={styles.heading}>General Information</h2>
        <div style={styles.inputGroup}>
          <label style={styles.label}>Full Name</label>
          <input 
            type="text" 
            style={styles.input} 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            required 
          />
        </div>
        <div style={styles.inputGroup}>
          <label style={styles.label}>Source</label>
          <select 
            style={styles.input} 
            value={source} 
            onChange={(e) => setSource(e.target.value)}
          >
            <option value="Call">Call</option>
            <option value="WhatsApp">WhatsApp</option>
            <option value="Field">Field</option>
          </select>
        </div>
      </div>

      {/* Right Section: Contact Details */}
      <div style={styles.rightSection}>
        <h2 style={styles.headingWhite}>Contact Details</h2>
        <div style={styles.inputGroup}>
          <label style={styles.labelWhite}>Phone Number</label>
          <input 
            type="text" 
            style={styles.inputWhite}
            value={phone} 
            onChange={(e) => setPhone(e.target.value)} 
            required 
          />
        </div>
        <button onClick={handleSubmit} style={styles.submitBtn}>
          Register Lead
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: { display: 'flex', maxWidth: '900px', margin: '40px auto', borderRadius: '15px', overflow: 'hidden', boxShadow: '0 15px 35px rgba(0,0,0,0.1)', backgroundColor: 'white', fontFamily: 'inherit' },
  leftSection: { flex: 1.2, padding: '50px' },
  rightSection: { flex: 1, padding: '50px', backgroundColor: '#4e46e5', color: 'white', display: 'flex', flexDirection: 'column', justifyContent: 'center' },
  heading: { color: '#4e46e5', marginBottom: '40px', fontSize: '24px', fontWeight: '600' },
  headingWhite: { color: 'white', marginBottom: '40px', fontSize: '24px', fontWeight: '500' },
  inputGroup: { marginBottom: '30px' },
  label: { display: 'block', fontSize: '12px', color: '#888', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '1px' },
  labelWhite: { display: 'block', fontSize: '12px', color: 'rgba(255,255,255,0.6)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '1px' },
  input: { width: '100%', border: 'none', borderBottom: '2px solid #f0f0f0', padding: '10px 0', outline: 'none', fontSize: '16px', color: '#333' },
  inputWhite: { width: '100%', backgroundColor: 'transparent', border: 'none', borderBottom: '2px solid rgba(255,255,255,0.2)', color: 'white', padding: '10px 0', outline: 'none', fontSize: '16px' },
  submitBtn: { marginTop: '20px', backgroundColor: 'white', color: '#4e46e5', border: 'none', padding: '15px 35px', borderRadius: '30px', fontWeight: 'bold', cursor: 'pointer', transition: '0.3s', fontSize: '14px' }
};

export default LeadForm;