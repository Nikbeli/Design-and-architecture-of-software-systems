import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:mobile/models/auth_model.dart';
import 'package:mobile/models/contract.dart';
import 'package:mobile/models/contract_detailed.dart';
import 'package:mobile/models/medical_service.dart';
import 'package:mobile/models/otp.dart';

class ApiService {
  static const baseUrl = 'http://10.0.2.2:8988/api/v1';

  static Future<void> login(LoginRequest request) async {
    final response = await http.post(
      Uri.parse('$baseUrl/auth/login'),
      headers: {'Content-Type': 'application/json'},
      body: jsonEncode(request.toJson()),
    );
    if (response.statusCode != 200) {
      throw Exception('Ошибка входа: ${response.body}');
    }
  }

  static Future<String> verifyOtpAndGetToken(OtpVerifyRequest request) async {
    final response = await http.post(
      Uri.parse('$baseUrl/auth/token'),
      headers: {'Content-Type': 'application/json'},
      body: jsonEncode(request.toJson()),
    );
    if (response.statusCode == 200) {
      return response.body;
    } else {
      throw Exception('Ошибка верификации OTP');
    }
  }

  static Future<List<MedicalService>> getMedicalServices({String? search}) async {
    final uri = Uri.parse('$baseUrl/medical_services').replace(
      queryParameters: {
        if (search != null && search.isNotEmpty) 'search': search,
      },
    );

    final response = await http.get(uri);
    if (response.statusCode == 200) {
      final data = jsonDecode(utf8.decode(response.bodyBytes));
      final List items = data['content'];
      return items.map((e) => MedicalService.fromJson(e)).toList();
    } else {
      throw Exception('Не удалось загрузить медицинские услуги');
    }
  }

  static Future<int> getCurrentUserId(String token) async {
    final response = await http.get(
      Uri.parse('$baseUrl/users/me'),
      headers: {
        'Authorization': 'Bearer $token',
      },
    );
    if (response.statusCode == 200) {
      final data = jsonDecode(response.body);
      return data['id'];
    } else {
      throw Exception('Не удалось получить профиль пользователя');
    }
  }

  static Future<List<ContractRequest>> getContracts(String token, int userId) async {
    final response = await http.get(
      Uri.parse('$baseUrl/contracts?userId=$userId'),
      headers: {'Authorization': 'Bearer $token'},
    );
    if (response.statusCode == 200) {
      final data = jsonDecode(utf8.decode(response.bodyBytes));
      final List items = data['content'];
      return items.map((e) => ContractRequest.fromJson(e)).toList();
    } else {
      throw Exception('Ошибка загрузки контрактов');
    }
  }

  static Future<ContractDetailed> getContractById(String token, int id) async {
    final response = await http.get(
      Uri.parse('$baseUrl/contract/$id'),
      headers: {'Authorization': 'Bearer $token'},
    );

    if (response.statusCode == 200) {
      final data = jsonDecode(utf8.decode(response.bodyBytes));
      return ContractDetailed.fromJson(data);
    } else {
      throw Exception('Не удалось загрузить договор');
    }
  }
}
