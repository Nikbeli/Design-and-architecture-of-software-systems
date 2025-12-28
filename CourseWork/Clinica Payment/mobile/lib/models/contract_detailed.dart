import 'package:mobile/models/medical_service.dart';

class ContractDetailed {
  final int id;
  final String status;
  final DateTime createdAt;
  final double totalAmount;
  final int? doctor;
  final int? employee;
  final List<MedicalService> medicalServices;

  ContractDetailed({
    required this.id,
    required this.status,
    required this.createdAt,
    required this.totalAmount,
    this.doctor,
    this.employee,
    required this.medicalServices,
  });

  factory ContractDetailed.fromJson(Map<String, dynamic> json) {
    return ContractDetailed(
      id: json['id'],
      status: json['status'],
      createdAt: DateTime.parse(json['createdAt']),
      totalAmount: (json['totalAmount'] as num).toDouble(),
      doctor: json['doctor'],
      employee: json['employee'],
      medicalServices: (json['medicalServices'] as List)
          .map((e) => MedicalService.fromJson(e))
          .toList(),
    );
  }
}
