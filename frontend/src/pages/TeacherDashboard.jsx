import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Users, BookOpen, Clock, User, UserCheck } from 'lucide-react';
import api from '../api';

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
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (!data) {
    return <div className="app-container" style={{ alignItems: 'center', justifyContent: 'center' }}>جاري التحميل...</div>;
  }

  const { teacher, groups, recent_sessions } = data;

  return (
    <div className="app-container">
      <div className="sidebar glass-panel">
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--surface-border)', margin: '0 auto 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <UserCheck size={40} color="var(--secondary)" />
          </div>
          <h3 className="gradient-text" style={{ margin: 0 }}>{teacher.teacher_name}</h3>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>لوحة تحكم المدرس</span>
        </div>

        <nav style={{ flex: 1 }}>
          <a href="#" className="nav-link active"><BookOpen size={18} /> المجموعات</a>
          <a href="#" className="nav-link"><Users size={18} /> الطلاب</a>
          <a href="#" className="nav-link"><Clock size={18} /> الجدول الزمني</a>
        </nav>

        <button className="btn btn-glass" onClick={handleLogout} style={{ width: '100%' }}>
          <LogOut size={18} /> تسجيل الخروج
        </button>
      </div>

      <div className="main-content">
        <header style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2rem' }}>أهلاً بك أستاذ/ة، {teacher.teacher_name.split(' ')[0]} 👋</h1>
          <p>إليك نظرة سريعة على مجموعاتك والجدول الزمني.</p>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          <div className="glass-card animate-fade-in delay-100">
            <h4 style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>عدد المجموعات</h4>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '1.5rem', fontWeight: 600 }}>{groups.length} مجموعات</span>
            </div>
          </div>
        </div>

        <h3 style={{ marginBottom: '1rem' }}>مجموعاتي</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '1.5rem' }}>
          {groups.map(group => (
            <div key={group.group_id} className="glass-card animate-fade-in delay-200">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div>
                  <h4 style={{ color: 'var(--primary-hover)', margin: 0 }}>{group.group_name}</h4>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>كورس: {group.course?.course_name}</span>
                </div>
                <div style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.8rem' }}>
                  عدد الطلاب: {group.current_students_count || 0}/{group.capacity}
                </div>
              </div>
              <button className="btn btn-primary" style={{ width: '100%', padding: '0.5rem', fontSize: '0.9rem' }}>إدارة المجموعة</button>
            </div>
          ))}
          {groups.length === 0 && <p>لا يوجد مجموعات مسندة إليك حالياً.</p>}
        </div>
      </div>
    </div>
  );
}
