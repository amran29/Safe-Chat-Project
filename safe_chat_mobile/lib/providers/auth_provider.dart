import 'package:flutter/material.dart';
// 👇 نستخدم استيراد واحد فقط مع اسم مستعار
import 'package:google_sign_in/google_sign_in.dart' as signIn;
import '../models/user_model.dart';
import '../services/api_service.dart';

class AuthProvider with ChangeNotifier {
  final ApiService _apiService = ApiService();

  // 👇 لاحظ هنا: استخدمنا signIn.GoogleSignIn في البداية وفي الكونستركتور أيضاً
  final signIn.GoogleSignIn _googleSignIn = signIn.GoogleSignIn(
    serverClientId: '972551327663-jcp3343op906kdcpgcq8v5etg7dd94gb.apps.googleusercontent.com',
    scopes: ['email'],
  );

  User? _user;
  User? get user => _user;

  bool _isLoading = false;
  bool get isLoading => _isLoading;

  Future<bool> signInWithGoogle() async {
    try {
      _isLoading = true;
      notifyListeners();

      // 👇 نستخدم البادئة signIn هنا أيضاً
      final signIn.GoogleSignInAccount? googleUser = await _googleSignIn.signIn();

      if (googleUser == null) {
        _isLoading = false;
        notifyListeners();
        return false;
      }

      // 👇 وهنا أيضاً
      final signIn.GoogleSignInAuthentication googleAuth = await googleUser.authentication;

      if (googleAuth.idToken == null) {
        print("Error: Missing Google ID Token");
        _isLoading = false;
        notifyListeners();
        return false;
      }

      final data = await _apiService.loginWithGoogle(googleAuth.idToken!);

      _user = User.fromJson(data['user']);

      _isLoading = false;
      notifyListeners();
      return true;
    } catch (e) {
      print("Login Error: $e");
      _isLoading = false;
      notifyListeners();
      return false;
    }
  }

  void logout() async {
    await _googleSignIn.signOut();
    _user = null;
    notifyListeners();
  }
}