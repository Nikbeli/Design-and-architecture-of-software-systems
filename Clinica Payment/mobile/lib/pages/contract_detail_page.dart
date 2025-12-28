import 'package:flutter/material.dart';
import 'package:mobile/data/repositories/api_service.dart';
import 'package:mobile/models/contract_detailed.dart';

class ContractDetailPage extends StatelessWidget {
  final String token;
  final int contractId;

  const ContractDetailPage({required this.token, required this.contractId});

  String translateStatus(String status) {
    switch (status) {
      case 'Pending': return 'В обработке';
      case 'Accept': return 'Принят';
      case 'Rejected': return 'Отклонён';
      default: return status;
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Договор #$contractId')),
      body: FutureBuilder<ContractDetailed>(
        future: ApiService.getContractById(token, contractId),
        builder: (context, snapshot) {
          if (snapshot.connectionState == ConnectionState.waiting)
            return Center(child: CircularProgressIndicator());

          if (snapshot.hasError)
            return Center(child: Text('Ошибка: ${snapshot.error}'));

          final contract = snapshot.data!;
          return Padding(
            padding: const EdgeInsets.all(16.0),
            child: ListView(
              children: [
                Text('Статус: ${translateStatus(contract.status)}'),
                SizedBox(height: 8),
                Text('Дата: ${contract.createdAt.toLocal().toString().split(" ")[0]}'),
                SizedBox(height: 8),
                Text('Сумма: ${contract.totalAmount.toStringAsFixed(2)} ₽'),
                SizedBox(height: 16),
                Text('ID врача: ${contract.doctor ?? 'Не указан'}'),
                Text('ID сотрудника: ${contract.employee ?? 'Не указан'}'),
                SizedBox(height: 16),
                Text('Услуги:', style: TextStyle(fontWeight: FontWeight.bold)),
                ...contract.medicalServices.map((s) => ListTile(
                  title: Text(s.name),
                  subtitle: Text(s.description),
                  trailing: Text('${s.price.toStringAsFixed(2)} ₽'),
                ))
              ],
            ),
          );
        },
      ),
    );
  }
}
