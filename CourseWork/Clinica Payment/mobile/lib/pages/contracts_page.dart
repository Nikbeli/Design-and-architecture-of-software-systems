import 'package:flutter/material.dart';
import 'package:mobile/data/repositories/api_service.dart';
import 'package:mobile/models/contract.dart';
import 'package:mobile/pages/contract_detail_page.dart';

class ContractsPage extends StatefulWidget {
  final String token;
  final int userId;

  ContractsPage({required this.token, required this.userId});

  @override
  _ContractsPageState createState() => _ContractsPageState();
}

class _ContractsPageState extends State<ContractsPage> {
  late Future<List<ContractRequest>> contracts;

  @override
  void initState() {
    super.initState();
    contracts = ApiService.getContracts(widget.token, widget.userId);
  }

  String translateStatus(String status) {
    switch (status) {
      case 'Pending':
        return 'В обработке';
      case 'Accept':
        return 'Принят';
      case 'Rejected':
        return 'Отклонён';
      default:
        return status;
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Ваши договоры')),
      body: FutureBuilder<List<ContractRequest>>(
        future: contracts,
        builder: (context, snapshot) {
          if (snapshot.connectionState == ConnectionState.waiting)
            return Center(child: CircularProgressIndicator());

          if (snapshot.hasError)
            return Center(child: Text('Ошибка: ${snapshot.error}'));

          final data = snapshot.data!;
          if (data.isEmpty) return Center(child: Text('Нет доступных договоров'));

          return ListView.builder(
            itemCount: data.length,
            itemBuilder: (_, index) {
              final contract = data[index];
              return ListTile(
                leading: Icon(Icons.description),
                title: Text('Статус: ${translateStatus(contract.status)}'),
                subtitle: Text(
                  'Дата: ${contract.createdAt.toLocal().toString().split(" ")[0]}\nСумма: ${contract.totalAmount.toStringAsFixed(2)} ₽',
                ),
                onTap: () {
                  Navigator.push(
                    context,
                    MaterialPageRoute(
                      builder: (_) => ContractDetailPage(
                        token: widget.token,
                        contractId: contract.id,
                      ),
                    ),
                  );
                },
              );
            },
          );
        },
      ),
    );
  }
}

