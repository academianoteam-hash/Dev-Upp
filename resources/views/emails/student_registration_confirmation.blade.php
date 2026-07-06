<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>تأكيد التسجيل - Dev-Up Academy</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Segoe UI', Arial, sans-serif; background: #0f172a; direction: rtl; }
        .wrapper { background: #0f172a; padding: 40px 20px; }
        .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 20px; overflow: hidden; box-shadow: 0 25px 60px rgba(0,0,0,0.4); }

        /* Header */
        .header { background: linear-gradient(135deg, #059669 0%, #10b981 100%); padding: 44px 36px; text-align: center; }
        .checkmark { width: 70px; height: 70px; background: rgba(255,255,255,0.2); border: 3px solid rgba(255,255,255,0.5); border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 32px; margin-bottom: 18px; }
        .header h1 { color: #fff; font-size: 26px; font-weight: 900; margin-bottom: 8px; }
        .header p { color: rgba(255,255,255,0.85); font-size: 15px; line-height: 1.6; }

        /* Body */
        .body { padding: 36px; }
        .greeting { font-size: 18px; font-weight: 700; color: #1e293b; margin-bottom: 12px; }
        .intro { font-size: 15px; color: #475569; line-height: 1.8; margin-bottom: 28px; }

        /* Summary Card */
        .summary-card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 16px; padding: 24px; margin-bottom: 28px; }
        .summary-title { font-size: 13px; font-weight: 800; color: #64748b; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 16px; }
        .summary-row { display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px solid #e2e8f0; }
        .summary-row:last-child { border-bottom: none; }
        .summary-key { font-size: 13px; color: #94a3b8; font-weight: 600; }
        .summary-val { font-size: 14px; color: #1e293b; font-weight: 700; text-align: left; max-width: 65%; }

        /* Course Badge */
        .course-badge { background: linear-gradient(135deg, #eff6ff, #dbeafe); border: 2px solid #93c5fd; border-radius: 14px; padding: 20px; text-align: center; margin-bottom: 28px; }
        .course-badge .label { font-size: 12px; font-weight: 700; color: #3b82f6; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px; }
        .course-badge .name { font-size: 20px; font-weight: 900; color: #1d4ed8; }

        /* Steps */
        .steps-title { font-size: 15px; font-weight: 800; color: #1e293b; margin-bottom: 16px; }
        .step { display: flex; gap: 14px; align-items: flex-start; margin-bottom: 14px; }
        .step-num { width: 32px; height: 32px; background: linear-gradient(135deg, #1d4ed8, #3b82f6); color: #fff; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 900; font-size: 13px; flex-shrink: 0; }
        .step-text strong { display: block; font-size: 14px; color: #1e293b; margin-bottom: 2px; }
        .step-text span { font-size: 13px; color: #64748b; }

        /* Footer */
        .footer { background: #f1f5f9; border-top: 1px solid #e2e8f0; padding: 24px 36px; text-align: center; }
        .footer p { font-size: 12px; color: #94a3b8; line-height: 1.7; }
        .footer strong { color: #64748b; }
        .academy-name { font-size: 16px; font-weight: 900; color: #3b82f6; margin-bottom: 8px; }
    </style>
</head>
<body>
<div class="wrapper">
    <div class="container">
        <!-- Header -->
        <div class="header">
            <div class="checkmark">✅</div>
            <h1>تم استلام طلبك بنجاح!</h1>
            <p>شكراً لتسجيلك في Dev-Up Academy<br>سنتواصل معك قريباً</p>
        </div>

        <!-- Body -->
        <div class="body">
            <p class="greeting">أهلاً {{ $data['full_name'] }} 👋</p>
            <p class="intro">
                تهانينا! لقد تم استلام طلب تسجيلك في أكاديميتنا بنجاح. يقوم فريقنا حالياً بمراجعة طلبك وسيتم تفعيل حسابك في أقرب وقت ممكن، وستصلك رسالة تأكيد على هذا البريد فور التفعيل.
            </p>

            <!-- Course Badge -->
            <div class="course-badge">
                <div class="label">📚 الكورس الذي طلبته</div>
                <div class="name">{{ $data['course_name'] }}</div>
            </div>

            <!-- Registration Summary -->
            <div class="summary-card">
                <div class="summary-title">📋 ملخص بيانات تسجيلك</div>
                <div class="summary-row">
                    <span class="summary-key">الاسم الكامل</span>
                    <span class="summary-val">{{ $data['full_name'] }}</span>
                </div>
                <div class="summary-row">
                    <span class="summary-key">البريد الإلكتروني</span>
                    <span class="summary-val">{{ $data['email'] }}</span>
                </div>
                <div class="summary-row">
                    <span class="summary-key">رقم الهاتف</span>
                    <span class="summary-val">{{ $data['phone'] }}</span>
                </div>
                <div class="summary-row">
                    <span class="summary-key">الجنس</span>
                    <span class="summary-val">{{ $data['gender'] === 'male' ? 'ذكر' : 'أنثى' }}</span>
                </div>
                <div class="summary-row">
                    <span class="summary-key">تاريخ الميلاد</span>
                    <span class="summary-val">{{ $data['date_of_birth'] }}</span>
                </div>
                @if($data['education_level'])
                <div class="summary-row">
                    <span class="summary-key">المرحلة الدراسية</span>
                    <span class="summary-val">{{ $data['education_level'] }}</span>
                </div>
                @endif
                <div class="summary-row">
                    <span class="summary-key">تاريخ التسجيل</span>
                    <span class="summary-val">{{ $data['registered_at'] }}</span>
                </div>
            </div>

            <!-- Next Steps -->
            <p class="steps-title">ما الذي سيحدث بعد ذلك؟</p>
            <div class="step">
                <div class="step-num">1</div>
                <div class="step-text">
                    <strong>مراجعة الطلب</strong>
                    <span>يقوم فريقنا بمراجعة طلبك والتحقق من بياناتك خلال 24-48 ساعة.</span>
                </div>
            </div>
            <div class="step">
                <div class="step-num">2</div>
                <div class="step-text">
                    <strong>التواصل معك</strong>
                    <span>سيتواصل معك أحد أعضاء الفريق عبر الهاتف لتأكيد تفاصيل الانضمام.</span>
                </div>
            </div>
            <div class="step">
                <div class="step-num">3</div>
                <div class="step-text">
                    <strong>تفعيل الحساب</strong>
                    <span>بعد التأكيد ستتمكن من تسجيل الدخول ومتابعة كورساتك عبر التطبيق.</span>
                </div>
            </div>
        </div>

        <!-- Footer -->
        <div class="footer">
            <p class="academy-name">🎓 Dev-Up Academy</p>
            <p>للاستفسار يمكنك التواصل معنا على<br>
            <strong>devupacademyy@gmail.com</strong></p>
            <p style="margin-top: 10px;">© {{ date('Y') }} Dev-Up Academy — جميع الحقوق محفوظة</p>
        </div>
    </div>
</div>
</body>
</html>
