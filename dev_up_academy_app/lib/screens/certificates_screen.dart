import 'package:flutter/material.dart';
import '../services/api_service.dart';

class CertificatesScreen extends StatefulWidget {
  const CertificatesScreen({super.key});

  @override
  State<CertificatesScreen> createState() => _CertificatesScreenState();
}

class _CertificatesScreenState extends State<CertificatesScreen> {
  List<dynamic> _certs = [];
  bool _loading = true;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    try {
      final resp = await ApiService.get('/student/certificates');
      setState(() {
        _certs = resp['data'] ?? [];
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
      appBar: AppBar(title: const Text('الشهادات')),
      body: _loading
          ? const Center(child: CircularProgressIndicator())
          : ListView.builder(
              itemCount: _certs.length,
              itemBuilder: (context, i) {
                final c = _certs[i];
                return ListTile(
                  leading: const Icon(
                    Icons.card_membership,
                    color: Colors.deepPurple,
                  ),
                  title: Text(c['certificate_number'] ?? c['title'] ?? 'شهادة'),
                  subtitle: Text(c['issued_at'] ?? ''),
                  onTap: () {},
                );
              },
            ),
    );
  }
}
