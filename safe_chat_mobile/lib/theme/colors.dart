import 'package:flutter/material.dart';

class AppColors {
  // الألوان الأساسية (Primary Colors)
  static const Color primary = Color(0xFF3fa3be);        // اللون الأساسي
  static const Color primaryDark = Color(0xFF184564);    // داكن للأساسي
  static const Color primaryLight = Color(0xFF3da9c3);   // فاتح للأساسي

  // الألوان الثانوية (Secondary Colors)
  static const Color secondary = Color(0xFF3c70ad);      // ثانوي رئيسي
  static const Color secondaryDark = Color(0xFF113b4d);  // داكن للثانوي
  static const Color secondaryLight = Color(0xFF1c697c); // فاتح للثانوي

  // ألوان التركيز (Accent Colors)
  static const Color accent1 = Color(0xFF3bafaa);        // لون مميز 1
  static const Color accent2 = Color(0xFF4480bd);        // لون مميز 2
  static const Color accent3 = Color(0xFF319596);        // لون مميز 3
  static const Color accent4 = Color(0xFF4d9cc8);        // لون مميز 4
  static const Color accent5 = Color(0xFF3ebcb8);        // لون مميز 5

  // ألوان إضافية (Additional Colors)
  static const Color blue1 = Color(0xFF5c98c0);
  static const Color blue2 = Color(0xFF44a7dc);
  static const Color blue3 = Color(0xFF3e94c4);
  static const Color blue4 = Color(0xFF3d8cc0);
  static const Color blue5 = Color(0xFF2288ad);
  static const Color teal1 = Color(0xFF14859d);
  static const Color teal2 = Color(0xFF094c54);
  static const Color navy1 = Color(0xFF244c94);

  // ألوان النص (Text Colors)
  static const Color textPrimary = Color(0xFF244454);   // نص رئيسي
  static const Color textSecondary = Color(0xFF344c84); // نص ثانوي
  static const Color textLight = Color(0xFF666666);     // نص فاتح
  static const Color textHint = Color(0xFF999999);      // نص تلميحات

  // ألوان الخلفية (Background Colors)
  static const Color background = Color(0xFFFFFFFF);    // خلفية أساسية
  static const Color surface = Color(0xFFF8F9FA);       // أسطح
  static const Color card = Color(0xFFF5F5F5);          // خلفية كارد
  static const Color divider = Color(0xFFEEEEEE);       // فاصل

  // ألوان الحالة (State Colors)
  static const Color success = Color(0xFF4CAF50);       // نجاح
  static const Color warning = Color(0xFFFF9800);       // تحذير
  static const Color error = Color(0xFFF44336);         // خطأ
  static const Color info = Color(0xFF2196F3);          // معلومات

  // تدرجات الألوان (Gradients)
  static const List<Color> primaryGradient = [
    Color(0xFF3fa3be),
    Color(0xFF3da9c3),
    Color(0xFF4d9cc8),
  ];

  static const List<Color> secondaryGradient = [
    Color(0xFF184564),
    Color(0xFF113b4d),
    Color(0xFF094c54),
  ];

  static const List<Color> blueGradient = [
    Color(0xFF3c70ad),
    Color(0xFF4480bd),
    Color(0xFF5c98c0),
  ];

  static const List<Color> tealGradient = [
    Color(0xFF3bafaa),
    Color(0xFF319596),
    Color(0xFF3ebcb8),
  ];

  // طرق مساعدة (Helper Methods)
  static Color fromHex(String hexString) {
    final buffer = StringBuffer();
    if (hexString.length == 6 || hexString.length == 7) buffer.write('ff');
    buffer.write(hexString.replaceFirst('#', ''));
    return Color(int.parse(buffer.toString(), radix: 16));
  }

  static MaterialColor createMaterialColor(Color color) {
    List<double> strengths = <double>[.05];
    Map<int, Color> swatch = <int, Color>{};
    final int r = color.red, g = color.green, b = color.blue;

    for (int i = 1; i < 10; i++) {
      strengths.add(0.1 * i);
    }

    for (final strength in strengths) {
      final double ds = 0.5 - strength;
      swatch[(strength * 1000).round()] = Color.fromRGBO(
        r + ((ds < 0 ? r : (255 - r)) * ds).round(),
        g + ((ds < 0 ? g : (255 - g)) * ds).round(),
        b + ((ds < 0 ? b : (255 - b)) * ds).round(),
        1,
      );
    }

    return MaterialColor(color.value, swatch);
  }

  // Material Color للألوان الأساسية
  static MaterialColor primaryMaterial = createMaterialColor(primary);
  static MaterialColor secondaryMaterial = createMaterialColor(secondary);
}