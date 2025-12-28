import 'package:flutter/material.dart';
import 'package:mobile/data/repositories/api_service.dart';
import 'package:mobile/models/auth_model.dart';
import 'otp_page.dart';

class LoginPage extends StatefulWidget {
  @override
  _LoginPageState createState() => _LoginPageState();
}

class _LoginPageState extends State<LoginPage> {
  final emailCtrl = TextEditingController();
  final passCtrl = TextEditingController();

  void handleLogin() async {
    try {
      await ApiService.login(LoginRequest(
        email: emailCtrl.text,
        password: passCtrl.text,
      ));
      Navigator.push(context, MaterialPageRoute(
        builder: (_) => OtpPage(email: emailCtrl.text),
      ));
    } catch (e) {
      ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('Ошибка входа: $e')));
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Вход')),
      body: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          children: [
            TextField(controller: emailCtrl, decoration: InputDecoration(labelText: 'Email')),
            TextField(controller: passCtrl, decoration: InputDecoration(labelText: 'Пароль'), obscureText: true),
            SizedBox(height: 20),
            ElevatedButton(onPressed: handleLogin, child: Text('Отправить код подтверждения')),
          ],
        ),
      ),
    );
  }
}
