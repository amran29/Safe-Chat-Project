import 'package:flutter/material.dart';

import '../theme/colors.dart';

class GradientContainer extends StatelessWidget {
  final Widget child;
  final bool isPrimary;

  const GradientContainer({
    super.key,
    required this.child,
    this.isPrimary = true,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: isPrimary
              ? AppColors.primaryGradient
              : AppColors.secondaryGradient,
        ),
      ),
      child: child,
    );
  }
}