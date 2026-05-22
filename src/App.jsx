import React, { useState } from 'react';
import TeacherPage from './pages/TeacherPage';
import PositionPage from './pages/PositionPage';

export default function App() {
  const [currentTab, setCurrentTab] = useState('teachers');

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', margin: 0, padding: 0 }}>
      {/* Header màu đỏ thương hiệu MindX theo hình mẫu */}
      <div style={{ background: '#d32f2f', color: '#fff', padding: '15px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ margin: 0, fontSize: '20px' }}>WEB FULLSTACK - FINAL TEST</h2>
        <div style={{ fontWeight: 'bold', fontSize: '22px' }}>mindX <span style={{ fontSize: '12px', fontWeight: 'normal' }}>Technology School</span></div>
      </div>

      {/* Thanh Menu Tabs */}
      <div style={{ background: '#f0f2f5', padding: '10px 20px', borderBottom: '1px solid #e8e8e8' }}>
        <button 
          onClick={() => setCurrentTab('teachers')} 
          style={{ padding: '10px 20px', marginRight: '10px', background: currentTab === 'teachers' ? '#1890ff' : '#fff', color: currentTab === 'teachers' ? '#fff' : '#000', border: '1px solid #d9d9d9', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
        >
          👤 Quản lý Giáo Viên
        </button>
        <button 
          onClick={() => setCurrentTab('positions')} 
          style={{ padding: '10px 20px', background: currentTab === 'positions' ? '#1890ff' : '#fff', color: currentTab === 'positions' ? '#fff' : '#000', border: '1px solid #d9d9d9', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
        >
          💼 Vị trí Công tác
        </button>
      </div>

      {/* Phần hiển thị nội dung động */}
      <div>
        {currentTab === 'teachers' ? <TeacherPage /> : <PositionPage />}
      </div>
    </div>
  );
}
