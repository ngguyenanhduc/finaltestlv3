import React from 'react';

export default function TeacherTable({ teachers }) {
  return (
    <table border="1" width="100%" cellPadding="10" style={{ borderCollapse: 'collapse', textAlign: 'left' }}>
      <thead style={{ background: '#fafafa' }}>
        <tr>
          <th>Mã</th>
          <th>Giáo viên</th>
          <th>Trình độ (cao nhất)</th>
          <th>TT Công tác</th>
          <th>Địa chỉ</th>
          <th>Trạng thái</th>
        </tr>
      </thead>
      <tbody>
        {teachers.map(t => (
          <tr key={t._id}>
            <td>{t.code}</td>
            <td>
              <strong>{t.userId?.name}</strong><br />
              <span style={{ fontSize: '12px', color: '#666' }}>
                {t.userId?.email} | {t.userId?.phoneNumber}
              </span>
            </td>
            <td>
              {t.degrees && t.degrees.length > 0 ? (
                <div>
                  <strong>{t.degrees[0].type}</strong><br />
                  {t.degrees[0].major}
                </div>
              ) : 'Chưa cập nhật'}
            </td>
            <td>{t.teacherPositionsId?.map(p => p.name).join(', ')}</td>
            <td>{t.userId?.address}</td>
            <td>
              <span style={{ background: '#f6ffed', color: '#52c41a', padding: '4px 8px', borderRadius: '4px' }}>
                Đang công tác
              </span>
            </td>
          </tr>
        ))}
        {teachers.length === 0 && (
          <tr>
            <td colSpan="6" style={{ textAlign: 'center', color: '#999' }}>Không có dữ liệu giáo viên nào.</td>
          </tr>
        )}
      </tbody>
    </table>
  );
}