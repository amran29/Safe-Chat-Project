import 'dart:convert';
import 'package:http/http.dart' as http;
import '../models/user_model.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';

class ApiService {
  // ⚠️ إذا كنت تستخدم محاكي أندرويد استخدم 10.0.2.2
  static const String baseUrl = 'http://10.0.2.2:3000/api';
  final _storage = const FlutterSecureStorage();

  // جلب التوكن المخزن
  Future<String?> getToken() async {
    return await _storage.read(key: 'jwt_token');
  }

  // تسجيل الدخول
  Future<Map<String, dynamic>> loginWithGoogle(String idToken) async {
    final response = await http.post(
      Uri.parse('$baseUrl/auth/login'),
      headers: {'Content-Type': 'application/json'},
      body: jsonEncode({'idToken': idToken}),
    );

    if (response.statusCode == 200) {
      final data = jsonDecode(response.body);
      // تخزين التوكن بأمان
      await _storage.write(key: 'jwt_token', value: data['token']);
      // تخزين الـ ID الخاص بي لمعرفة رسائلي
      await _storage.write(key: 'my_user_id', value: data['user']['id']);
      return data;
    } else {
      throw Exception('Failed to login: ${response.body}');
    }
  }

  // جلب الرسائل
  Future<List<dynamic>> getMessages(int page) async {
    final token = await getToken();
    final response = await http.get(
      Uri.parse('$baseUrl/messages?page=$page'),
      headers: {
        'Authorization': 'Bearer $token',
        'Content-Type': 'application/json',
      },
    );

    if (response.statusCode == 200) {
      final data = jsonDecode(response.body);
      return data['data']; // إرجاع القائمة
    } else {
      throw Exception('Failed to load messages');
    }
  }

  // إرسال رسالة
  Future<void> sendMessage(String content) async {
    final token = await getToken();
    await http.post(
      Uri.parse('$baseUrl/messages'),
      headers: {
        'Authorization': 'Bearer $token',
        'Content-Type': 'application/json',
      },
      body: jsonEncode({'content': content}),
    );
  }
}