import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import 'package:http/http.dart' as http; // نحتاج http هنا للحذف المباشر
import '../models/message_model.dart';
import '../services/api_service.dart';
import '../services/socket_service.dart';

class ChatProvider with ChangeNotifier {
  final ApiService _apiService = ApiService();
  final SocketService _socketService = SocketService();
  final _storage = const FlutterSecureStorage();

  List<Message> _messages = [];
  List<Message> get messages => _messages;

  bool _isLoading = false;
  bool get isLoading => _isLoading;

  String? myUserId;

  void initChat() async {
    myUserId = await _storage.read(key: 'my_user_id');
    _socketService.connect();

    // 1. الاستماع للرسائل الجديدة
    _socketService.onNewMessage((data) {
      if (myUserId != null) {
        final newMessage = Message.fromJson(data, myUserId!);
        // نتأكد أن الرسالة ليست موجودة مسبقاً لمنع التكرار
        if (!_messages.any((m) => m.id == newMessage.id)) {
          _messages.insert(0, newMessage);
          notifyListeners();
        }
      }
    });

    _socketService.socket.on('message_updated', (data) {
      final updatedMsg = Message.fromJson(data, myUserId ?? '');
      final index = _messages.indexWhere((m) => m.id == updatedMsg.id);
      if (index != -1) {
        _messages[index] = updatedMsg; // استبدال الرسالة القديمة بالجديدة
        notifyListeners();
      }
    });

    // 2. الاستماع لحدث الحذف من السيرفر (Real-time Delete)
    // نحتاج لإضافة دالة في SocketService لهذا، لكن للتبسيط سنكتفي بالتحديث المحلي الآن

    fetchMessages();
  }

  Future<void> fetchMessages({int page = 1}) async {
    if (page == 1) _isLoading = true;
    notifyListeners();

    try {
      final data = await _apiService.getMessages(page);
      myUserId = await _storage.read(key: 'my_user_id');

      final newMessages = data.map((json) => Message.fromJson(json, myUserId!)).toList();

      if (page == 1) {
        _messages = newMessages;
      } else {
        _messages.addAll(newMessages);
      }
    } catch (e) {
      print(e);
    }

    _isLoading = false;
    notifyListeners();
  }

  Future<void> sendMessage(String content) async {
    try {
      await _apiService.sendMessage(content);
    } catch (e) {
      print("Send Error: $e");
    }
  }

  Future<void> editMessage(String messageId, String newContent) async {
    try {
      final token = await _apiService.getToken();
      await http.put(
        Uri.parse('${ApiService.baseUrl}/messages/$messageId'),
        headers: {
          'Authorization': 'Bearer $token',
          'Content-Type': 'application/json',
        },
        body: jsonEncode({'content': newContent}),
      );
      // التحديث سيتم عبر السوكت، لكن يمكننا التحديث محلياً أيضاً للسرعة
    } catch (e) {
      print("Edit Error: $e");
    }
  }

  // ✅ دالة الحذف الجديدة
  Future<void> deleteMessage(String messageId) async {
    try {
      final token = await _apiService.getToken();
      // استدعاء API الحذف
      final response = await http.delete(
        Uri.parse('${ApiService.baseUrl}/messages/$messageId'),
        headers: {
          'Authorization': 'Bearer $token',
        },
      );

      if (response.statusCode == 200) {
        // حذف الرسالة من القائمة محلياً لتحديث الشاشة فوراً
        _messages.removeWhere((msg) => msg.id == messageId);
        notifyListeners();
      }
    } catch (e) {
      print("Delete Error: $e");
    }
  }

  @override
  void dispose() {
    _socketService.disconnect();
    super.dispose();
  }
}