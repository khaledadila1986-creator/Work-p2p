class UserModel {
  final String id;
  final String name;
  final String email;
  final String userType; // 'freelancer' or 'client'
  final String? profileImage;
  final String? bio;
  final List<String> skills;
  final double rating;
  final int reviewsCount;
  final Map<String, dynamic>? wallet;
  final DateTime createdAt;

  UserModel({
    required this.id,
    required this.name,
    required this.email,
    required this.userType,
    this.profileImage,
    this.bio,
    this.skills = const [],
    this.rating = 0.0,
    this.reviewsCount = 0,
    this.wallet,
    required this.createdAt,
  });

  factory UserModel.fromJson(Map<String, dynamic> json) {
    return UserModel(
      id: json['id'] ?? '',
      name: json['name'] ?? '',
      email: json['email'] ?? '',
      userType: json['userType'] ?? 'freelancer',
      profileImage: json['profileImage'],
      bio: json['bio'],
      skills: List<String>.from(json['skills'] ?? []),
      rating: (json['rating'] ?? 0.0).toDouble(),
      reviewsCount: json['reviewsCount'] ?? 0,
      wallet: json['wallet'],
      createdAt: DateTime.parse(json['createdAt'] ?? DateTime.now().toIso8601String()),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'name': name,
      'email': email,
      'userType': userType,
      'profileImage': profileImage,
      'bio': bio,
      'skills': skills,
      'rating': rating,
      'reviewsCount': reviewsCount,
      'wallet': wallet,
      'createdAt': createdAt.toIso8601String(),
    };
  }
}