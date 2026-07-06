<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>طالب جديد - Dev-Up Academy</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Segoe UI', Arial, sans-serif; background: #0f172a; color: #1e293b; direction: rtl; }
        .wrapper { background: #0f172a; padding: 40px 20px; }
        .container { max-width: 620px; margin: 0 auto; background: #ffffff; border-radius: 20px; overflow: hidden; box-shadow: 0 25px 60px rgba(0,0,0,0.4); }

        /* Header */
        .header { background: linear-gradient(135deg, #1d4ed8 0%, #3b82f6 100%); padding: 40px 36px; text-align: center; }
        .header-badge { display: inline-block; background: rgba(255,255,255,0.15); border: 1px solid rgba(255,255,255,0.3); color: #fff; font-size: 13px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; padding: 6px 16px; border-radius: 50px; margin-bottom: 16px; }
        .header h1 { color: #fff; font-size: 28px; font-weight: 800; margin-bottom: 8px; }
        .header p { color: rgba(255,255,255,0.8); font-size: 15px; }

        /* Body */
        .body { padding: 36px; }
        .alert-box { background: #eff6ff; border: 2px solid #bfdbfe; border-radius: 12px; padding: 18px 20px; margin-bottom: 28px; display: flex; align-items: flex-start; gap: 12px; }
        .alert-icon { font-size: 24px; flex-shrink: 0; margin-top: 2px; }
        .alert-text strong { display: block; font-size: 15px; color: #1d4ed8; margin-bottom: 4px; }
        .alert-text span { font-size: 14px; color: #475569; }

        /* Info Grid */
        .section-title { font-size: 13px; font-weight: 800; text-transform: uppercase; letter-spacing: 1.5px; color: #94a3b8; margin-bottom: 14px; margin-top: 28px; padding-bottom: 8px; border-bottom: 1px solid #e2e8f0; }
        .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        .info-card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 14px 16px; }
        .info-label { font-size: 11px; font-weight: 700; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 4px; }
        .info-value { font-size: 15px; font-weight: 700; color: #1e293b; }
        .info-card.full { grid-column: 1 / -1; }

        /* Highlight */
        .course-highlight { background: linear-gradient(135deg, #eff6ff, #dbeafe); border: 2px solid #3b82f6; border-radius: 14px; padding: 20px; margin-top: 20px; text-align: center; }
        .course-highlight .label { font-size: 12px; font-weight: 700; color: #3b82f6; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px; }
        .course-highlight .name { font-size: 22px; font-weight: 900; color: #1d4ed8; }

        /* Action */
        .action-section { text-align: center; margin: 32px 0; }
        .btn { display: inline-block; background: linear-gradient(135deg, #1d4ed8, #3b82f6); color: #fff !important; text-decoration: none; padding: 14px 32px; border-radius: 12px; font-weight: 700; font-size: 15px; box-shadow: 0 8px 25px rgba(59,130,246,0.4); }

        /* Footer */
        .footer { background: #f8fafc; border-top: 1px solid #e2e8f0; padding: 24px 36px; text-align: center; }
        .footer p { font-size: 13px; color: #94a3b8; line-height: 1.7; }
        .footer strong { color: #64748b; }

        @media (max-width: 480px) {
            .info-grid { grid-template-columns: 1fr; }
            .body { padding: 24px; }
        }
    </style>
</head>
<body>
<div class="wrapper">
    <div class="container">
        <!-- Header -->
        <div class="header">
            <div class="header-badge">🎓 Dev-Up Academy</div>
            <h1>📩 تسجيل طالب جديد</h1>
            <p>تم استلام طلب تسجيل جديد ويحتاج إلى مراجعة وتفعيل</p>
        </div>

        <!-- Body -->
        <div class="body">
            <div class="alert-box">
                <span class="alert-icon">⚡</span>
                <div class="alert-text">
                    <strong>يحتاج طلب التسجيل هذا إلى مراجعتك وتفعيله</strong>
                    <span>قام الطالب بالتسجيل من خلال تطبيق الطلاب. يرجى الدخول إلى لوحة التحكم لمراجعة الطلب.</span>
                </div>
            </div>

            <!-- Personal Info -->
            <div class="section-title">📋 البيانات الشخصية</div>
            <div class="info-grid">
                <div class="info-card">
                    <div class="info-label">الاسم الكامل</div>
                    <div class="info-value">{{ $data['full_name'] }}</div>
                </div>
                <div class="info-card">
                    <div class="info-label">الجنس</div>
                    <div class="info-value">{{ $data['gender'] === 'male' ? 'ذكر' : 'أنثى' }}</div>
                </div>
                <div class="info-card">
                    <div class="info-label">تاريخ الميلاد</div>
                    <div class="info-value">{{ $data['date_of_birth'] }}</div>
                </div>
                <div class="info-card">
                    <div class="info-label">المرحلة الدراسية</div>
                    <div class="info-value">{{ $data['education_level'] ?: 'غير محدد' }}</div>
                </div>
            </div>

            <!-- Contact Info -->
            <div class="section-title">📞 بيانات التواصل</div>
            <div class="info-grid">
                <div class="info-card full">
                    <div class="info-label">البريد الإلكتروني</div>
                    <div class="info-value">{{ $data['email'] }}</div>
                </div>
                <div class="info-card">
                    <div class="info-label">رقم هاتف الطالب</div>
                    <div class="info-value">{{ $data['phone'] }}</div>
                </div>
                <div class="info-card">
                    <div class="info-label">رقم هاتف ولي الأمر</div>
                    <div class="info-value">{{ $data['parent_phone'] ?: 'غير محدد' }}</div>
                </div>
            </div>

            <!-- Desired Course -->
            <div class="section-title">📚 الكورس المطلوب</div>
            <div class="course-highlight">
                <div class="label">الكورس الذي يرغب الطالب بالانضمام إليه</div>
                <div class="name">{{ $data['course_name'] }}</div>
            </div>

            <!-- Extra Info -->
            @if($data['interests'] || $data['how_know_us'])
            <div class="section-title">💡 معلومات إضافية</div>
            <div class="info-grid">
                @if($data['interests'])
                <div class="info-card">
                    <div class="info-label">الاهتمامات</div>
                    <div class="info-value" style="font-size: 13px; font-weight: 600;">{{ $data['interests'] }}</div>
                </div>
                @endif
                @if($data['how_know_us'])
                <div class="info-card">
                    <div class="info-label">كيف عرف عنا</div>
                    <div class="info-value" style="font-size: 13px; font-weight: 600;">{{ $data['how_know_us'] }}</div>
                </div>
                @endif
            </div>
            @endif

            <!-- Registration Time -->
            <div class="info-grid" style="margin-top: 20px;">
                <div class="info-card">
                    <div class="info-label">تاريخ التسجيل</div>
                    <div class="info-value" style="font-size: 13px;">{{ $data['registered_at'] }}</div>
                </div>
                <div class="info-card">
                    <div class="info-label">اسم المستخدم</div>
                    <div class="info-value" style="font-size: 13px;">{{ $data['username'] }}</div>
                </div>
            </div>

            <!-- Action Button -->
            <div class="action-section">
                <a href="{{ url('/pending-students') }}" class="btn">
                    🔍 مراجعة طلبات التسجيل المعلقة
                </a>
            </div>
        </div>

        <!-- Footer -->
        <div class="footer">
            <p>تم إرسال هذا البريد تلقائياً من نظام <strong>Dev-Up Academy</strong><br>
            وقت الاستلام: {{ $data['registered_at'] }}</p>
        </div>
    </div>
</div>
</body>
</html>
