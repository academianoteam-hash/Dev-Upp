import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import FrontendLayout from '../components/FrontendLayout';

export default function TeacherDashboard() {
  const [data, setData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.get('/teacher/dashboard');
        setData(response.data.data);
      } catch (err) {
        if (err.response?.status === 401) {
          navigate('/login');
        }
      }
    };
    fetchData();
  }, [navigate]);

  const handleLogout = () => {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
    navigate('/login');
  };

  if (!data) {
    return <div style={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center' }}>جاري التحميل...</div>;
  }

  const { teacher, groups } = data;

  return (
    <FrontendLayout user={teacher} role="teacher" onLogout={handleLogout}>
        <header style={{ marginBottom: '2rem' }}>
          <h1 className="fw-900 text-main mb-1">أهلاً بك أستاذ/ة، {teacher.teacher_name.split(' ')[0]} 👋</h1>
          <p className="text-muted fw-500">إليك نظرة سريعة على مجموعاتك والجدول الزمني.</p>
        </header>

        <div className="dashboard-grid">
          <div className="card-soft card-3d animate-fade-in delay-100">
            <h4 className="text-muted fw-600 mb-2">عدد المجموعات</h4>
            <div className="d-flex align-items-center gap-2">
              <span className="fs-4 fw-800 text-main">{groups.length} مجموعات</span>
            </div>
          </div>
        </div>

        <h3 className="fw-800 text-main mb-3">مجموعاتي</h3>
        <div className="dashboard-grid">
          {groups.map(group => (
            <div key={group.group_id} className="card-soft card-3d animate-fade-in delay-200">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div>
                  <h4 className="fw-800 text-primary mb-1">{group.group_name}</h4>
                  <span className="text-muted fw-500">كورس: {group.course?.course_name}</span>
                </div>
                <div style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.8rem', fontWeight: 600 }}>
                  عدد الطلاب: {group.current_students_count || 0}/{group.capacity}
                </div>
              </div>
              <button className="btn btn-primary w-100 mt-2">إدارة المجموعة</button>
            </div>
          ))}
          {groups.length === 0 && <p className="text-muted">لا يوجد مجموعات مسندة إليك حالياً.</p>}
        </div>
    </FrontendLayout>
  );
}
