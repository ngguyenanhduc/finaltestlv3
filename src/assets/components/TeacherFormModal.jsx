import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function TeacherFormModal({ isOpen, onClose, onRefresh }) {
  const [positions, setPositions] = useState([]);
  const [userForm, setUserForm] = useState({ name: '', email: '', phoneNumber: '', address: '', identity: '', dob: '' });
  const [selectedPositions, setSelectedPositions] = useState([]);
  const [degrees, setDegrees] = useState([]);
  const [newDegree, setNewDegree] = useState({ type: 'Cử nhân', school: '', major: '', year: 2026, isGraduated: true });

  useEffect(() => {
    if (isOpen) {
      axios.get('http://localhost:5000/teacher-positions').then(res => setPositions(res.data.data));
    }
  }, [isOpen]);

  const handleAddDegree = () => {
    if (!newDegree.school || !newDegree.major) return alert('Vui lòng điền thông tin học vị!');
    setDegrees([...degrees, newDegree]);
    setNewDegree({ type: 'Cử nhân', school: '', major: '', year: 2026, isGraduated: true });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...userForm, teacherPositionsId: selectedPositions, degrees };
      await axios.post('http://localhost:5000/teachers', payload);
      alert('Tạo thông tin giáo viên thành công!');
      onRefresh();
      onClose();
    } catch (err) {
      alert(err.response?.data?.message || 'Lỗi khi tạo giáo viên');
    }
  };

  if (!isOpen) return null;

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
      <div style={{ background: '#fff', width: '75%', maxHeight: '90vh', overflowY: 'auto', padding: '30px', borderRadius: '8px', position: 'relative' }}>
        <button onClick={onClose} style={{ position: 'absolute', top: '15px', right: '15px', fontSize: '18px', cursor: 'pointer', background: 'none', border: 'none' }}>✕</button>
        <h2>Tạo thông tin giáo viên</h2>
        
        <form onSubmit={handleSubmit}>
          <h3>Thông tin cá nhân</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
            <input type="text" placeholder="* Họ và tên" required onChange={e => setUserForm({...userForm, name: e.target.value})} style={{ padding: '8px' }} />
            <input type="date" required onChange={e => setUserForm({...userForm, dob: e.target.value})} style={{ padding: '8px' }} />
            <input type="text" placeholder="* Số điện thoại" required onChange={e => setUserForm({...userForm, phoneNumber: e.target.value})} style={{ padding: '8px' }} />
            <input type="email" placeholder="* Email" required onChange={e => setUserForm({...userForm, email: e.target.value})} style={{ padding: '8px' }} />
            <input type="text" placeholder="* Số CCCD" required onChange={e => setUserForm({...userForm, identity: e.target.value})} style={{ padding: '8px' }} />
            <input type="text" placeholder="* Địa chỉ thường trú" required onChange={e => setUserForm({...userForm, address: e.target.value})} style={{ padding: '8px' }} />
          </div>

          <h3>Thông tin công tác</h3>
          <select multiple style={{ width: '100%', height: '80px', padding: '5px' }} onChange={e => setSelectedPositions(Array.from(e.target.selectedOptions, opt => opt.value))}>
            {positions.map(p => <option key={p._id} value={p._id}>{p.name}</option>)}
          </select>
          <small style={{ color: '#666' }}> giữ nút Ctrl để chọn nhiều vị trí công tác</small>

          <h3>Học vị (Degrees)</h3>
          <div style={{ display: 'flex', gap: '10px' }}>
            <select value={newDegree.type} onChange={e => setNewDegree({...newDegree, type: e.target.value})} style={{ padding: '8px' }}>
              <option value="Cử nhân">Cử nhân</option>
              <option value="Thạc sĩ">Thạc sĩ</option>
              <option value="Tiến sĩ">Tiến sĩ</option>
            </select>
            <input type="text" placeholder="Trường đào tạo" value={newDegree.school} onChange={e => setNewDegree({...newDegree, school: e.target.value})} style={{ padding: '8px', flex: 1 }} />
            <input type="text" placeholder="Chuyên ngành" value={newDegree.major} onChange={e => setNewDegree({...newDegree, major: e.target.value})} style={{ padding: '8px', flex: 1 }} />
            <input type="number" value={newDegree.year} onChange={e => setNewDegree({...newDegree, year: Number(e.target.value)})} style={{ padding: '8px', width: '90px' }} />
            <button type="button" onClick={handleAddDegree} style={{ padding: '8px 15px' }}>Thêm</button>
          </div>
          <ul>
            {degrees.map((d, i) => <li key={i}>{d.type} - {d.major} tại {d.school} (Năm {d.year})</li>)}
          </ul>

          <button type="submit" style={{ width: '100%', background: '#ff4d4f', color: '#fff', border: 'none', padding: '12px', fontSize: '16px', fontWeight: 'bold', marginTop: '20px', cursor: 'pointer' }}>LƯU THÔNG TIN</button>
        </form>
      </div>
    </div>
  );
}