import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import FrontendLayout from '../components/FrontendLayout';

export default function StudentDashboard() {
  const [data, setData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.get('/student/dashboard');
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

  const { student, groups, payment_status, total_due } = data;

  return (
    <FrontendLayout user={student} role="student" onLogout={handleLogout}>
        <header style={{ marginBottom: '2rem' }}>
          <h1 className="fw-900 text-main mb-1">أهلاً بك، {student.student_name.split(' ')[0]} 👋</h1>
          <p className="text-muted fw-500">إليك ملخص سريع لأدائك وحالتك الأكاديمية.</p>
        </header>

        <div className="dashboard-grid">
          <div className="card-soft card-3d animate-fade-in delay-100">
            <h4 className="text-muted fw-600 mb-2">حالة الدفع</h4>
            <div className="d-flex align-items-center gap-2">
              <span className="fs-4 fw-800 text-main">{payment_status === 'paid' ? 'خالص' : 'مستحق'}</span>
              {payment_status === 'paid' && <i className="fas fa-check-circle text-success fs-4"></i>}
            </div>
            {total_due > 0 && <p className="text-danger fw-600 mt-2 mb-0">مبلغ مستحق: {total_due} جنيه</p>}
          </div>

          <div className="card-soft card-3d animate-fade-in delay-200">
            <h4 className="text-muted fw-600 mb-2">الكورسات الحالية</h4>
            <span className="fs-4 fw-800 text-main">{groups.length} كورسات</span>
          </div>
        </div>

        <h3 className="fw-800 text-main mb-3">كورساتي</h3>
        <div className="dashboard-grid">
          {groups.map(group => (
            <div key={group.group_id} className="card-soft card-3d animate-fade-in delay-300">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div>
                  <h4 className="fw-800 text-primary mb-1">{group.course?.course_name || 'غير محدد'}</h4>
                  <span className="text-muted fw-500">مجموعة: {group.group_name}</span>
                </div>
                <div style={{ background: 'rgba(59, 130, 246, 0.1)', color: 'var(--accent)', padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.8rem', fontWeight: 600 }}>
                  نشط
                </div>
              </div>
              <p className="text-muted fw-500 mb-0">المواعيد: {group.schedule_type === 'regular' ? 'منتظم' : 'مرن'}</p>
            </div>
          ))}
          {groups.length === 0 && <p className="text-muted">لا يوجد كورسات مسجلة حالياً.</p>}
        </div>
    </FrontendLayout>
  );
}
