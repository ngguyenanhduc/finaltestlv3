import React, { useState } from 'react';
import axios from 'axios';

export default function PositionDrawer({ isOpen, onClose, onRefresh }) {
  const [formData, setFormData] = useState({ name: '', code: '', des: '', isActive: true });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/teacher-positions', formData);
      alert('Tạo vị trí công tác thành công!');
      setFormData({ name: '', code: '', des: '', isActive: true });
      onRefresh(); // Tải lại danh sách bên ngoài trang chính
      onClose();   // Đóng khung nhập liệu
    } catch (err) {
      alert(err.response?.data?.message || 'Có lỗi xảy ra khi tạo vị trí!');
    }
  };

  if (!isOpen) return null;

  return (
    <div style={{ position: 'fixed', top: 0, right: 0, width: '400px', height: '100%', background: '#fff', boxShadow: '-2px 0 10px rgba(0,0,0,0.2)', padding: '20px', zIndex: 1000 }}>
      <button onClick={onClose} style={{ float: 'right', background: 'none', border: 'none', fontSize: '18px', cursor: 'pointer' }}>✕ Close</button>
      <h3 style={{ borderBottom: '1px solid #ccc', paddingBottom: '10px' }}>Vị trí công tác</h3>
      <form onSubmit={handleSubmit} style={{ marginTop: '20px' }}>
        <label><strong>* Mã:</strong></label><br />
        <input type="text" required value={formData.code} onChange={e => setFormData({...formData, code: e.target.value})} style={{ width: '100%', padding: '8px', margin: '8px 0 15px 0' }} /><br />
        
        <label><strong>* Tên:</strong></label><br />
        <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} style={{ width: '100%', padding: '8px', margin: '8px 0 15px 0' }} /><br />
        
        <label><strong>* Mô tả:</strong></label><br />
        <textarea value={formData.des} onChange={e => setFormData({...formData, des: e.target.value})} style={{ width: '100%', padding: '8px', margin: '8px 0 15px 0', height: '80px' }} /><br />
        
        <label><strong>* Trạng thái:</strong></label><br />
        <div style={{ margin: '8px 0 25px 0' }}>
          <button type="button" onClick={() => setFormData({...formData, isActive: true})} style={{ padding: '8px 15px', background: formData.isActive ? '#3f51b5' : '#eee', color: formData.isActive ? '#fff' : '#000', border: '1px solid #ccc', cursor: 'pointer' }}>Hoạt động</button>
          <button type="button" onClick={() => setFormData({...formData, isActive: false})} style={{ padding: '8px 15px', background: !formData.isActive ? '#3f51b5' : '#eee', color: !formData.isActive ? '#fff' : '#000', border: '1px solid #ccc', cursor: 'pointer', marginLeft: '5px' }}>Ngừng</button>
        </div>

        <button type="submit" style={{ background: '#4caf50', color: 'white', padding: '12px 20px', width: '100%', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>💾 Lưu</button>
      </form>
    </div>
  );
}