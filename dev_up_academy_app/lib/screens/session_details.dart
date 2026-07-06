import 'package:flutter/material.dart';
import '../services/api_service.dart';

class SessionDetails extends StatefulWidget {
  final dynamic sessionId;
  const SessionDetails({super.key, required this.sessionId});

  @override
  State<SessionDetails> createState() => _SessionDetailsState();
}

class _SessionDetailsState extends State<SessionDetails> {
  Map<String, dynamic>? _data;
  bool _loading = true;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    try {
      final resp = await ApiService.get('/sessions/${widget.sessionId}');
      setState(() {
        _data = resp['data'];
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
      appBar: AppBar(title: const Text('تفاصيل الجلسة')),
      body: _loading
          ? const Center(child: CircularProgressIndicator())
          : _data == null
          ? const Center(child: Text('لا توجد بيانات'))
          : Padding(
              padding: const EdgeInsets.all(16.0),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    _data!['title'] ?? 'جلسة',
                    style: const TextStyle(
                      fontSize: 20,
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                  const SizedBox(height: 8),
                  Text(_data!['description'] ?? ''),
                  const SizedBox(height: 16),
                  const Text(
                    'المواد',
                    style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
                  ),
                  const SizedBox(height: 8),
                  Expanded(
                    child: ListView.builder(
                      itemCount: (_data!['materials'] ?? []).length,
                      itemBuilder: (ctx, i) {
                        final m = _data!['materials'][i];
                        return ListTile(
                          title: Text(m['title'] ?? m['file_name'] ?? 'مادة'),
                          onTap: () {},
                        );
                      },
                    ),
                  ),
                ],
              ),
            ),
    );
  }
}
