# هيكل المشروع Work P2P

## 📱 Frontend (Flutter App)

### الهيكل الأساسي:
```
flutter_app/
├── lib/
│   ├── main.dart                 # نقطة البداية
│   ├── screens/                  # الشاشات
│   │   ├── home_screen.dart
│   │   ├── auth/
│   │   │   ├── login_screen.dart
│   │   │   └── signup_screen.dart
│   │   ├── projects/
│   │   │   ├── projects_list_screen.dart
│   │   │   ├── project_detail_screen.dart
│   │   │   └── create_project_screen.dart
│   │   ├── profile/
│   │   │   ├── profile_screen.dart
│   │   │   └── edit_profile_screen.dart
│   │   └── messages/
│   │       └── messages_screen.dart
│   ├── widgets/                  # المكونات القابلة لإعادة الاستخدام
│   │   ├── project_card.dart
│   │   ├── user_card.dart
│   │   └── bottom_nav.dart
│   ├── models/                   # نماذج البيانات
│   │   ├── user_model.dart
│   │   ├── project_model.dart
│   │   ├── proposal_model.dart
│   │   └── message_model.dart
│   ├── services/                 # خدمات API والـ calls
│   │   ├── api_service.dart
│   │   ├── auth_service.dart
│   │   ├── project_service.dart
│   │   └── payment_service.dart
│   ├── providers/                # State Management
│   │   ├── auth_provider.dart
│   │   ├── project_provider.dart
│   │   ├── user_provider.dart
│   │   └── theme_provider.dart
│   ├── constants/
│   │   ├── colors.dart
│   │   ├── strings.dart
│   │   └── urls.dart
│   └── utils/
│       ├── validators.dart
│       ├── formatters.dart
│       └── helpers.dart
├── assets/
│   ├── images/
│   ├── icons/
│   └── animations/
└── pubspec.yaml                  # الاعتماديات
```

## 🖥️ Backend (Node.js)

### الهيكل الأساسي:
```
backend/
├── models/                       # نماذج Mongoose
│   ├── User.js
│   ├── Project.js
│   ├── Proposal.js
│   ├── Message.js
│   ├── Review.js
│   └── Payment.js
├── routes/                       # المسارات (Routes)
│   ├── auth.js                   # المصادقة
│   ├── users.js                  # المستخدمون
│   ├── projects.js               # المشاريع
│   ├── proposals.js              # العروض
│   ├── messages.js               # الرسائل
│   ├── payments.js               # الدفع
│   └── reviews.js                # التقييمات
├── controllers/                  # معالجات الطلبات
│   ├── authController.js
│   ├── userController.js
│   ├── projectController.js
│   └── paymentController.js
├── middleware/                   # البرمجيات الوسيطة
│   ├── auth.js                   # التحقق من التوكن
│   ├── validation.js             # التحقق من البيانات
│   └── errorHandler.js           # معالجة الأخطاء
├── config/                       # الإعدادات
│   ├── database.js
│   ├── stripe.js
│   └── web3.js
├── utils/                        # الأدوات المساعدة
│   ├── email.js                  # إرسال البريد الإلكتروني
│   ├── crypto.js                 # تشفير البيانات
│   └── validators.js             # التحقق من الصحة
├── server.js                     # نقطة البداية
├── .env.example                  # متغيرات البيئة
└── package.json
```

## 🔄 تدفق البيانات

### 1. التسجيل والمصادقة:
```
User Input → Flutter App → API /auth/signup → Backend → MongoDB → JWT Token → App
```

### 2. البحث عن المشاريع:
```
Freelancer → /api/projects?category=writing → Backend → MongoDB → Projects List → App
```

### 3. تقديم عرض:
```
Freelancer → Submit Proposal → API /proposals → Backend → Database → Notification → Client
```

### 4. الدفع بالعملات الرقمية:
```
Payment Request → Stripe/Web3 → Process → Wallet Transfer → Payment Record → Notification
```

## 🔐 المصادقة والأمان

- استخدام JWT للمصادقة
- تشفير كلمات المرور بـ bcryptjs
- CORS محمي
- Rate limiting
- Token validation على كل endpoint

## 📡 Real-time Communication

- استخدام Socket.IO للرسائل الفورية
- Notifications للعروض الجديدة
- Updates للمشاريع

## 💳 نظام الدفع

### المدفوعات المدعومة:
- Stripe (بطاقات ائتمان)
- Bitcoin (BTC)
- Ethereum (ETH)
- Tether (USDT)

## 🗄️ قاعدة البيانات

### MongoDB Collections:
- **users** - بيانات المستخدمين
- **projects** - المشاريع المنشورة
- **proposals** - العروض المقدمة
- **messages** - الرسائل بين المستخدمين
- **reviews** - التقييمات والمراجعات
- **payments** - سجل المدفوعات

---

**استمرار التطوير والإضافات قادمة!**