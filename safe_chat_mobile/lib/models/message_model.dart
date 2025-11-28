class Message {
  final String id;
  final String content;
  final String userId;
  final String senderName;
  final String? senderAvatar;
  final DateTime createdAt;
  final bool isMe; // هل أنا المرسل؟ (لتحديد مكان الفقاعة يمين/يسار)

  Message({
    required this.id,
    required this.content,
    required this.userId,
    required this.senderName,
    this.senderAvatar,
    required this.createdAt,
    this.isMe = false,
  });

  factory Message.fromJson(Map<String, dynamic> json, String myUserId) {
    return Message(
      id: json['id'],
      content: json['content'],
      userId: json['user_id'],
      senderName: json['sender_name'] ?? 'Unknown',
      senderAvatar: json['sender_avatar'],
      createdAt: DateTime.parse(json['created_at']),
      isMe: json['user_id'] == myUserId, // مقارنة لتحديد المالك
    );
  }
}