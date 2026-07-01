import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, BookOpen, Calendar, CreditCard, User, CheckCircle } from 'lucide-react';
import api from '../api';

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
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (!data) {
    return <div className="app-container" style={{ alignItems: 'center', justifyContent: 'center' }}>جاري التحميل...</div>;
  }

  const { student, groups, payment_status, total_due } = data;

  return (
    <div className="app-container">
      <div className="sidebar glass-panel">
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--surface-border)', margin: '0 auto 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <User size={40} color="var(--primary)" />
          </div>
          <h3 className="gradient-text" style={{ margin: 0 }}>{student.student_name}</h3>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>لوحة تحكم الطالب</span>
        </div>

        <nav style={{ flex: 1 }}>
          <a href="#" className="nav-link active"><BookOpen size={18} /> نظرة عامة</a>
          <a href="#" className="nav-link"><Calendar size={18} /> جدولي الأسبوعي</a>
          <a href="#" className="nav-link"><CreditCard size={18} /> الدفعات والفواتير</a>
        </nav>

        <button className="btn btn-glass" onClick={handleLogout} style={{ width: '100%' }}>
          <LogOut size={18} /> تسجيل الخروج
        </button>
      </div>

      <div className="main-content">
        <header style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2rem' }}>أهلاً بك، {student.student_name.split(' ')[0]} 👋</h1>
          <p>إليك ملخص سريع لأدائك وحالتك الأكاديمية.</p>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          <div className="glass-card animate-fade-in delay-100">
            <h4 style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>حالة الدفع</h4>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '1.5rem', fontWeight: 600 }}>{payment_status === 'paid' ? 'خالص' : 'مستحق'}</span>
              {payment_status === 'paid' ? <CheckCircle color="var(--success)" size={24} /> : null}
            </div>
            {total_due > 0 && <p style={{ color: 'var(--danger)', marginTop: '0.5rem' }}>مبلغ مستحق: {total_due} جنيه</p>}
          </div>

          <div className="glass-card animate-fade-in delay-200">
            <h4 style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>الكورسات الحالية</h4>
            <span style={{ fontSize: '1.5rem', fontWeight: 600 }}>{groups.length} كورسات</span>
          </div>
        </div>

        <h3 style={{ marginBottom: '1rem' }}>كورساتي</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '1.5rem' }}>
          {groups.map(group => (
            <div key={group.group_id} className="glass-card animate-fade-in delay-300">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div>
                  <h4 style={{ color: 'var(--primary-hover)', margin: 0 }}>{group.course?.course_name || 'غير محدد'}</h4>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>مجموعة: {group.group_name}</span>
                </div>
                <div style={{ background: 'rgba(59, 130, 246, 0.1)', color: 'var(--secondary)', padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.8rem' }}>
                  نشط
                </div>
              </div>
              <p style={{ fontSize: '0.9rem' }}>المواعيد: {group.schedule_type === 'regular' ? 'منتظم' : 'مرن'}</p>
            </div>
          ))}
          {groups.length === 0 && <p>لا يوجد كورسات مسجلة حالياً.</p>}
        </div>
      </div>
    </div>
  );
}
