import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus, User, Lock, Mail, Phone, Calendar, BookOpen, Loader2, CheckCircle } from 'lucide-react';
import api from '../api';

export default function Signup() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1 = form, 2 = success
  const [studentInfo, setStudentInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [courses, setCourses] = useState([]);
  const [errors, setErrors] = useState({});
  const [generalError, setGeneralError] = useState('');

  const [form, setForm] = useState({
    full_name: '',
    email: '',
    phone: '',
    password: '',
    password_confirmation: '',
    date_of_birth: '',
    gender: '',
    education_level: '',
    parent_phone: '',
    interests: '',
    how_know_us: '',
    course_id: '',
  });

  useEffect(() => {
    api.get('/courses').then(res => {
      if (res.data.status === 'success') setCourses(res.data.data);
    }).catch(() => {});
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});
    setGeneralError('');

    try {
      const response = await api.post('/register', form);
      if (response.data.status === 'success') {
        setStudentInfo(response.data.data);
        setStep(2);
      }
    } catch (err) {
      if (err.response?.status === 422) {
        // Validation errors from Laravel
        const laravelErrors = err.response.data.errors || {};
        setErrors(laravelErrors);
      } else {
        setGeneralError(err.response?.data?.message || 'حدث خطأ. يرجى المحاولة مرة أخرى.');
      }
    } finally {
      setLoading(false);
    }
  };

  const Field = ({ name, label, icon: Icon, type = 'text', required = false, children }) => (
    <div style={{ marginBottom: '1.25rem' }}>
      <label className="input-label">{label}{required && <span style={{ color: '#ef4444', marginRight: '2px' }}>*</span>}</label>
      <div style={{ position: 'relative' }}>
        {Icon && <Icon size={16} style={{ position: 'absolute', right: '0.9rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', pointerEvents: 'none' }} />}
        {children || (
          <input
            type={type}
            name={name}
            value={form[name]}
            onChange={handleChange}
            className="glass-input"
            style={{ paddingRight: Icon ? '2.4rem' : '1rem', borderColor: errors[name] ? '#ef4444' : undefined }}
            required={required}
          />
        )}
      </div>
      {errors[name] && <p style={{ color: '#f87171', fontSize: '0.78rem', marginTop: '0.3rem' }}>{errors[name][0]}</p>}
    </div>
  );

  if (step === 2) {
    const info = studentInfo || {};
    const genderLabel = info.gender === 'male' ? 'ذكر' : 'أنثى';
    const howKnowMap = { social_media: 'وسائل التواصل الاجتماعي', friend: 'صديق', google: 'بحث Google', advertisement: 'إعلان', other: 'أخرى' };

    return (
      <div className="al-root al-dark" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem 1rem' }}>
        <div className="card-soft animate-fade-in" style={{ width: '100%', maxWidth: '580px', padding: '0', overflow: 'hidden' }}>

          {/* Success Header */}
          <div style={{ background: 'linear-gradient(135deg, #059669, #10b981)', padding: '2.5rem', textAlign: 'center' }}>
            <div style={{ width: '72px', height: '72px', background: 'rgba(255,255,255,0.2)', border: '3px solid rgba(255,255,255,0.5)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', fontSize: '2rem' }}>✅</div>
            <h2 style={{ color: '#fff', fontWeight: 900, fontSize: '1.5rem', marginBottom: '0.5rem' }}>تم التسجيل بنجاح! 🎉</h2>
            <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.95rem' }}>تم استلام طلبك وإرسال تأكيد على بريدك الإلكتروني</p>
          </div>

          <div style={{ padding: '2rem' }}>

            {/* Email notice */}
            <div style={{ background: 'rgba(59,130,246,0.08)', border: '1.5px solid rgba(59,130,246,0.25)', borderRadius: '12px', padding: '1rem 1.25rem', marginBottom: '1.75rem', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
              <i className="fas fa-envelope-open-text text-primary" style={{ marginTop: '3px', fontSize: '1.1rem' }}></i>
              <div>
                <p style={{ fontWeight: 700, color: 'var(--text)', marginBottom: '3px' }}>تحقق من بريدك الإلكتروني</p>
                <p className="text-muted" style={{ fontSize: '0.85rem' }}>تم إرسال رسالة تأكيل تحتوي على تفاصيل تسجيلك إلى <strong style={{ color: 'var(--accent)' }}>{info.email}</strong></p>
              </div>
            </div>

            {/* Course highlight */}
            <div style={{ background: 'rgba(59,130,246,0.08)', border: '2px solid rgba(59,130,246,0.3)', borderRadius: '14px', padding: '1.25rem', textAlign: 'center', marginBottom: '1.5rem' }}>
              <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>📚 الكورس المطلوب</p>
              <p style={{ fontSize: '1.25rem', fontWeight: 900, color: 'var(--text)' }}>{info.course_name}</p>
            </div>

            {/* Info Summary Grid */}
            <p style={{ fontWeight: 800, color: 'var(--text)', marginBottom: '1rem', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-muted)' }}>📋 ملخص بياناتك</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1.75rem' }}>
              {[
                { label: 'الاسم الكامل', value: info.full_name },
                { label: 'الجنس', value: genderLabel },
                { label: 'رقم الهاتف', value: info.phone },
                { label: 'تاريخ الميلاد', value: info.date_of_birth },
                ...(info.education_level ? [{ label: 'المرحلة الدراسية', value: info.education_level }] : []),
                ...(info.parent_phone ? [{ label: 'هاتف ولي الأمر', value: info.parent_phone }] : []),
                ...(info.how_know_us ? [{ label: 'كيف عرفت عنا', value: howKnowMap[info.how_know_us] || info.how_know_us }] : []),
                { label: 'تاريخ التسجيل', value: info.registered_at },
              ].map((item, i) => (
                <div key={i} style={{ background: 'var(--surface2)', border: '1px solid var(--card-border)', borderRadius: '10px', padding: '0.85rem 1rem' }}>
                  <p style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: '4px' }}>{item.label}</p>
                  <p style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text)' }}>{item.value || '—'}</p>
                </div>
              ))}
            </div>

            {/* Steps */}
            <p style={{ fontWeight: 800, color: 'var(--text)', marginBottom: '1rem' }}>ما الذي سيحدث بعد ذلك؟</p>
            {[
              { n: 1, title: 'مراجعة الطلب', desc: 'يقوم فريقنا بمراجعة طلبك خلال 24-48 ساعة.' },
              { n: 2, title: 'التواصل معك', desc: 'سيتواصل معك أحد أعضاء الفريق عبر الهاتف لتأكيد تفاصيل الانضمام.' },
              { n: 3, title: 'تفعيل الحساب', desc: 'ستتمكن من تسجيل الدخول ومتابعة كورساتك بعد التأكيد.' },
            ].map(s => (
              <div key={s.n} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div style={{ width: '32px', height: '32px', background: 'linear-gradient(135deg, #1d4ed8, #3b82f6)', color: '#fff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '0.85rem', flexShrink: 0 }}>{s.n}</div>
                <div>
                  <p style={{ fontWeight: 700, color: 'var(--text)', fontSize: '0.9rem' }}>{s.title}</p>
                  <p className="text-muted" style={{ fontSize: '0.82rem' }}>{s.desc}</p>
                </div>
              </div>
            ))}

            <Link to="/login" className="btn btn-primary w-100 mt-3" style={{ marginTop: '1.5rem', padding: '0.9rem', justifyContent: 'center' }}>
              <i className="fas fa-sign-in-alt" style={{ marginLeft: '0.5rem' }}></i> الانتقال لتسجيل الدخول
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="al-root al-dark" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem 1rem' }}>
      <div className="card-soft card-3d animate-fade-in" style={{ width: '100%', maxWidth: '620px', padding: '2.5rem' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '60px', height: '60px', borderRadius: '15px', background: 'var(--input-bg)', border: '1px solid var(--border)', marginBottom: '1rem' }}>
            <UserPlus size={30} className="text-primary" />
          </div>
          <h2 className="fw-900 text-main">إنشاء حساب جديد</h2>
          <p className="text-muted fw-500 mt-1">انضم إلى Dev-Up Academy اليوم</p>
        </div>

        {generalError && (
          <div style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', color: '#fca5a5', padding: '0.75rem 1rem', borderRadius: '10px', marginBottom: '1.5rem', fontSize: '0.9rem', textAlign: 'center' }}>
            {generalError}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* 2-column grid for some fields */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 1.25rem' }}>
            <Field name="full_name" label="الاسم الكامل" icon={User} required>
              <input type="text" name="full_name" value={form.full_name} onChange={handleChange} className="glass-input" style={{ paddingRight: '2.4rem', borderColor: errors.full_name ? '#ef4444' : undefined }} placeholder="محمد أحمد" required />
            </Field>

            <Field name="email" label="البريد الإلكتروني" icon={Mail} required>
              <input type="email" name="email" value={form.email} onChange={handleChange} className="glass-input" style={{ paddingRight: '2.4rem', borderColor: errors.email ? '#ef4444' : undefined }} placeholder="example@email.com" required />
            </Field>

            <Field name="phone" label="رقم الهاتف" icon={Phone} required>
              <input type="tel" name="phone" value={form.phone} onChange={handleChange} className="glass-input" style={{ paddingRight: '2.4rem', borderColor: errors.phone ? '#ef4444' : undefined }} placeholder="01xxxxxxxxx" required />
            </Field>

            <Field name="date_of_birth" label="تاريخ الميلاد" icon={Calendar} required>
              <input type="date" name="date_of_birth" value={form.date_of_birth} onChange={handleChange} className="glass-input" style={{ paddingRight: '2.4rem', borderColor: errors.date_of_birth ? '#ef4444' : undefined }} required />
            </Field>
          </div>
          {errors.full_name && <p style={{ color: '#f87171', fontSize: '0.78rem', marginTop: '-1rem', marginBottom: '0.75rem' }}>{errors.full_name[0]}</p>}
          {errors.email && <p style={{ color: '#f87171', fontSize: '0.78rem', marginTop: '-1rem', marginBottom: '0.75rem' }}>{errors.email[0]}</p>}
          {errors.phone && <p style={{ color: '#f87171', fontSize: '0.78rem', marginTop: '-1rem', marginBottom: '0.75rem' }}>{errors.phone[0]}</p>}
          {errors.date_of_birth && <p style={{ color: '#f87171', fontSize: '0.78rem', marginTop: '-1rem', marginBottom: '0.75rem' }}>{errors.date_of_birth[0]}</p>}

          {/* Password */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 1.25rem' }}>
            <div style={{ marginBottom: '1.25rem' }}>
              <label className="input-label">كلمة المرور <span style={{ color: '#ef4444' }}>*</span></label>
              <div style={{ position: 'relative' }}>
                <Lock size={16} style={{ position: 'absolute', right: '0.9rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', pointerEvents: 'none' }} />
                <input type="password" name="password" value={form.password} onChange={handleChange} className="glass-input" style={{ paddingRight: '2.4rem', borderColor: errors.password ? '#ef4444' : undefined }} placeholder="8 أحرف على الأقل" required />
              </div>
              {errors.password && <p style={{ color: '#f87171', fontSize: '0.78rem', marginTop: '0.3rem' }}>{errors.password[0]}</p>}
            </div>

            <div style={{ marginBottom: '1.25rem' }}>
              <label className="input-label">تأكيد كلمة المرور <span style={{ color: '#ef4444' }}>*</span></label>
              <div style={{ position: 'relative' }}>
                <Lock size={16} style={{ position: 'absolute', right: '0.9rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', pointerEvents: 'none' }} />
                <input type="password" name="password_confirmation" value={form.password_confirmation} onChange={handleChange} className="glass-input" style={{ paddingRight: '2.4rem' }} placeholder="أعد كتابة كلمة المرور" required />
              </div>
            </div>
          </div>

          {/* Gender + Course */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 1.25rem' }}>
            <div style={{ marginBottom: '1.25rem' }}>
              <label className="input-label">الجنس <span style={{ color: '#ef4444' }}>*</span></label>
              <select name="gender" value={form.gender} onChange={handleChange} className="glass-input" style={{ borderColor: errors.gender ? '#ef4444' : undefined }} required>
                <option value="">اختر الجنس</option>
                <option value="male">ذكر</option>
                <option value="female">أنثى</option>
              </select>
              {errors.gender && <p style={{ color: '#f87171', fontSize: '0.78rem', marginTop: '0.3rem' }}>{errors.gender[0]}</p>}
            </div>

            <div style={{ marginBottom: '1.25rem' }}>
              <label className="input-label">الكورس المطلوب <span style={{ color: '#ef4444' }}>*</span></label>
              <div style={{ position: 'relative' }}>
                <BookOpen size={16} style={{ position: 'absolute', right: '0.9rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', pointerEvents: 'none' }} />
                <select name="course_id" value={form.course_id} onChange={handleChange} className="glass-input" style={{ paddingRight: '2.4rem', borderColor: errors.course_id ? '#ef4444' : undefined }} required>
                  <option value="">اختر الكورس</option>
                  {courses.map(c => (
                    <option key={c.course_id} value={c.course_id}>{c.course_name}</option>
                  ))}
                </select>
              </div>
              {errors.course_id && <p style={{ color: '#f87171', fontSize: '0.78rem', marginTop: '0.3rem' }}>{errors.course_id[0]}</p>}
            </div>
          </div>

          {/* Optional fields */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 1.25rem' }}>
            <div style={{ marginBottom: '1.25rem' }}>
              <label className="input-label">المرحلة الدراسية</label>
              <input type="text" name="education_level" value={form.education_level} onChange={handleChange} className="glass-input" placeholder="مثال: الصف الثالث الثانوي" />
            </div>
            <div style={{ marginBottom: '1.25rem' }}>
              <label className="input-label">رقم هاتف ولي الأمر</label>
              <input type="tel" name="parent_phone" value={form.parent_phone} onChange={handleChange} className="glass-input" placeholder="01xxxxxxxxx" />
            </div>
          </div>

          <div style={{ marginBottom: '1.25rem' }}>
            <label className="input-label">الاهتمامات</label>
            <input type="text" name="interests" value={form.interests} onChange={handleChange} className="glass-input" placeholder="مثال: البرمجة، الرياضيات..." />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label className="input-label">كيف عرفت عنا؟</label>
            <select name="how_know_us" value={form.how_know_us} onChange={handleChange} className="glass-input">
              <option value="">اختر</option>
              <option value="social_media">وسائل التواصل الاجتماعي</option>
              <option value="friend">عن طريق صديق</option>
              <option value="google">بحث Google</option>
              <option value="advertisement">إعلان</option>
              <option value="other">أخرى</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary w-100" disabled={loading} style={{ padding: '0.9rem', fontSize: '1rem' }}>
            {loading
              ? <><Loader2 size={20} className="animate-spin" style={{ marginLeft: '0.5rem' }} /> جاري التسجيل...</>
              : <><UserPlus size={20} style={{ marginLeft: '0.5rem' }} /> إنشاء الحساب</>
            }
          </button>

          <p className="text-muted fw-500 mt-3" style={{ textAlign: 'center', fontSize: '0.875rem' }}>
            لديك حساب بالفعل؟{' '}
            <Link to="/login" style={{ color: 'var(--accent)', fontWeight: 700, textDecoration: 'none' }}>تسجيل الدخول</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
