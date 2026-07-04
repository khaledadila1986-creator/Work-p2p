class ProjectModel {
  final String id;
  final String title;
  final String description;
  final String category;
  final double budget;
  final String currency; // BTC, ETH, USDT, etc.
  final String status; // 'open', 'in-progress', 'completed'
  final List<String> requiredSkills;
  final DateTime deadline;
  final String clientId;
  final String? assignedTo;
  final int proposals;
  final DateTime createdAt;

  ProjectModel({
    required this.id,
    required this.title,
    required this.description,
    required this.category,
    required this.budget,
    required this.currency,
    required this.status,
    required this.requiredSkills,
    required this.deadline,
    required this.clientId,
    this.assignedTo,
    this.proposals = 0,
    required this.createdAt,
  });

  factory ProjectModel.fromJson(Map<String, dynamic> json) {
    return ProjectModel(
      id: json['id'] ?? '',
      title: json['title'] ?? '',
      description: json['description'] ?? '',
      category: json['category'] ?? '',
      budget: (json['budget'] ?? 0.0).toDouble(),
      currency: json['currency'] ?? 'USD',
      status: json['status'] ?? 'open',
      requiredSkills: List<String>.from(json['requiredSkills'] ?? []),
      deadline: DateTime.parse(json['deadline'] ?? DateTime.now().toIso8601String()),
      clientId: json['clientId'] ?? '',
      assignedTo: json['assignedTo'],
      proposals: json['proposals'] ?? 0,
      createdAt: DateTime.parse(json['createdAt'] ?? DateTime.now().toIso8601String()),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'title': title,
      'description': description,
      'category': category,
      'budget': budget,
      'currency': currency,
      'status': status,
      'requiredSkills': requiredSkills,
      'deadline': deadline.toIso8601String(),
      'clientId': clientId,
      'assignedTo': assignedTo,
      'proposals': proposals,
      'createdAt': createdAt.toIso8601String(),
    };
  }
}