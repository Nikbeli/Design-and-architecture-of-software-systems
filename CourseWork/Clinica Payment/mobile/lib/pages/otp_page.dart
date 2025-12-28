import 'package:flutter/material.dart';
import 'package:mobile/data/repositories/api_service.dart';
import 'package:mobile/models/otp.dart';
import 'contracts_page.dart'; // Страница просмотра контрактов

class OtpPage extends StatefulWidget {
  final String email;
  OtpPage({required this.email});

  @override
  _OtpPageState createState() => _OtpPageState();
}

class _OtpPageState extends State<OtpPage> {
  final codeCtrl = TextEditingController();

  void verifyOtp() async {
    try {
      final token = await ApiService.verifyOtpAndGetToken(
        OtpVerifyRequest(email: widget.email, otp: codeCtrl.text),
      );
      final userId = await ApiService.getCurrentUserId(token);
      Navigator.pushReplacement(
        context,
        MaterialPageRoute(builder: (_) => ContractsPage(token: token, userId: userId)),
      );
    } catch (e) {
      ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('Ошибка OTP: $e')));
    }
}

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Код подтверждения')),
      body: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          children: [
            TextField(controller: codeCtrl, decoration: InputDecoration(labelText: 'Код подтверждения')),
            SizedBox(height: 20),
            ElevatedButton(onPressed: verifyOtp, child: Text('Войти')),
          ],
        ),
      ),
    );
  }
}
