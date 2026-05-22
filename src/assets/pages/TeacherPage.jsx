import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TeacherFormModal from '../components/TeacherFormModal';
import TeacherTable from '../components/TeacherTable';
export default function TeacherPage() {
  const [teachers, setTeachers] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchTeachers = async () => {
    const res = await axios.get(`http://localhost:5000/teachers?page=${page}&limit=5`);
    setTeachers(res.data.data);
    setTotalPages(res.data.pagination.pages);
  };

  useEffect(() => { fetchTeachers(); }, [page]);

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '20px' }}>
        <button onClick={() => setIsModalOpen(true)} style={{ background: '#1890ff', color: '#fff', padding: '10px 15px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>+ Tạo mới</button>
      </div>

      <table border="1" width="100%" cellPadding="10" style={{ borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead style={{ background: '#fafafa' }}>
          <tr>
            <th>Mã</th><th>Giáo viên</th><th>Trình độ (cao nhất)</th><th>TT Công tác</th><th>Địa chỉ</th><th>Trạng thái</th>
          </tr>
        </thead>
        <tbody>
          {teachers.map(t => (
            <tr key={t._id}>
              <td>{t.code}</td>
              <td>
                <strong>{t.userId?.name}</strong><br />
                <span style={{ fontSize: '12px', color: '#666' }}>{t.userId?.email} | {t.userId?.phoneNumber}</span>
              </td>
              <td>
                {t.degrees && t.degrees.length > 0 ? (
                  <div><strong>{t.degrees[0].type}</strong><br />{t.degrees[0].major}</div>
                ) : 'Chưa cập nhật'}
              </td>
              <td>{t.teacherPositionsId?.map(p => p.name).join(', ')}</td>
              <td>{t.userId?.address}</td>
              <td><span style={{ background: '#f6ffed', color: '#52c41a', padding: '4px 8px', borderRadius: '4px' }}>Đang công tác</span></td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Phân trang */}
      <div style={{ marginTop: '15px', textAlign: 'right' }}>
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>Trước</button>
        <span style={{ margin: '0 10px' }}>Trang {page} / {totalPages}</span>
        <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>Sau</button>
      </div>

      <TeacherFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onRefresh={fetchTeachers} />
    </div>
  );
}