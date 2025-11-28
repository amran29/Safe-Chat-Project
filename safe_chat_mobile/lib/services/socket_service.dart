import 'package:socket_io_client/socket_io_client.dart' as IO;

class SocketService {
  late IO.Socket socket;

  void connect() {
    // ⚠️ نفس الرابط المستخدم في الـ API
    socket = IO.io('http://10.0.2.2:3000', <String, dynamic>{
      'transports': ['websocket'],
      'autoConnect': false,
    });

    socket.connect();

    socket.onConnect((_) {
      print('✅ Connected to Socket Server');
    });

    socket.onDisconnect((_) => print('❌ Disconnected'));
  }

  // الاستماع لحدث رسالة جديدة
  void onNewMessage(Function(dynamic) callback) {
    socket.on('new_message', (data) {
      callback(data);
    });
  }

  void disconnect() {
    socket.disconnect();
  }
}