class ContractRequest {
  int id;
  String status;
  DateTime createdAt;
  double totalAmount;

  ContractRequest({required this.id, required this.status, required this.createdAt, required this.totalAmount});

  factory ContractRequest.fromJson(Map<String, dynamic> json) {
    return ContractRequest(
      id: json['id'],
      status: json['status'],
      createdAt: DateTime.parse(json['createdAt']),
      totalAmount: (json['totalAmount'] as num).toDouble(),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'status': status,
      'createdAt': createdAt.toIso8601String(),
      'totalAmount': totalAmount,
    };
  }
}