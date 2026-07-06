import 'package:flutter/material.dart';
import '../services/api_service.dart';

class AssignmentsScreen extends StatefulWidget {
  const AssignmentsScreen({super.key});

  @override
  State<AssignmentsScreen> createState() => _AssignmentsScreenState();
}

class _AssignmentsScreenState extends State<AssignmentsScreen> {
  List<dynamic> _assignments = [];
  bool _loading = true;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    try {
      final resp = await ApiService.get('/student/assignments');
      setState(() {
        _assignments = resp['data'] ?? [];
        _loading = false;
      });
    } catch (e) {
      if (!mounted) return;
      ScaffoldMessenger.of(
        context,
      ).showSnackBar(SnackBar(content: Text(e.toString())));
      setState(() => _loading = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('الواجبات')),
      body: _loading
          ? const Center(child: CircularProgressIndicator())
          : ListView.builder(
              itemCount: _assignments.length,
              itemBuilder: (context, i) {
                final a = _assignments[i];
                return ListTile(
                  leading: const Icon(
                    Icons.assignment,
                    color: Colors.deepPurple,
                  ),
                  title: Text(a['title'] ?? 'واجب'),
                  subtitle: Text(a['due_date'] ?? ''),
                  onTap: () {},
                );
              },
            ),
    );
  }
}
