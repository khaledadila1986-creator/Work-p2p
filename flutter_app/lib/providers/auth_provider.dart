import 'package:flutter/foundation.dart';

class AuthProvider extends ChangeNotifier {
  bool _isAuthenticated = false;
  String? _token;
  Map<String, dynamic>? _user;

  bool get isAuthenticated => _isAuthenticated;
  String? get token => _token;
  Map<String, dynamic>? get user => _user;

  // Login
  Future<void> login(String email, String password) async {
    try {
      // TODO: Implement login logic with backend
      _isAuthenticated = true;
      notifyListeners();
    } catch (e) {
      throw Exception('فشل تسجيل الدخول: $e');
    }
  }

  // Sign Up
  Future<void> signup(String name, String email, String password, String userType) async {
    try {
      // TODO: Implement signup logic with backend
      _isAuthenticated = true;
      notifyListeners();
    } catch (e) {
      throw Exception('فشل إنشاء الحساب: $e');
    }
  }

  // Logout
  void logout() {
    _isAuthenticated = false;
    _token = null;
    _user = null;
    notifyListeners();
  }

  // Verify Email
  Future<void> verifyEmail(String email, String code) async {
    try {
      // TODO: Implement email verification
      notifyListeners();
    } catch (e) {
      throw Exception('فشل التحقق من البريد: $e');
    }
  }
}