import React, { useState, useEffect } from 'react';
import axios from 'axios';
import PositionDrawer from '../components/PositionDrawer';

export default function PositionPage() {
  const [positions, setPositions] = useState([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const fetchPositions = async () => {
    const res = await axios.get('http://localhost:5000/teacher-positions');
    setPositions(res.data.data);
  };

  useEffect(() => { fetchPositions(); }, []);

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h3>Danh sách vị trí làm việc (công tác) của giáo viên</h3>
        <button onClick={() => setIsDrawerOpen(true)} style={{ background: '#1890ff', color: '#fff', border: 'none', padding: '10px 15px', cursor: 'pointer', borderRadius: '4px' }}>+ Tạo</button>
      </div>

      <table border="1" width="100%" cellPadding="10" style={{ borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ background: '#fafafa' }}>
            <th>STT</th><th>Mã</th><th>Tên</th><th>Trạng thái</th><th>Mô tả</th>
          </tr>
        </thead>
        <tbody>
          {positions.map((p, index) => (
            <tr key={p._id}>
              <td>{index + 1}</td>
              <td>{p.code}</td>
              <td>{p.name}</td>
              <td>
                <span style={{ padding: '4px 8px', background: p.isActive ? '#e6f7ff' : '#f5f5f5', color: p.isActive ? '#1890ff' : '#666', border: '1px solid', borderRadius: '4px', fontSize: '13px' }}>
                  {p.isActive ? 'Hoạt động' : 'Ngừng'}
                </span>
              </td>
              <td>{p.des}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <PositionDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} onRefresh={fetchPositions} />
    </div>
  );
}