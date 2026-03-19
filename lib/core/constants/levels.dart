import 'package:flutter/material.dart';

class LevelData {
  final int id;
  final List<List<Offset>> paths; // List of paths (walls)
  final Offset start;
  final Offset end;
  final double pathWidth; // The 'corridor' width if it's a corridor-based level
  final List<Rect> walls; // Or a list of rects if wall-based
  
  LevelData({
    required this.id,
    required this.paths,
    required this.start,
    required this.end,
    this.pathWidth = 50.0,
    this.walls = const [],
  });
}

class Levels {
  static List<LevelData> allLevels = [
    // Level 1: Simple straight line
    LevelData(
      id: 1,
      paths: [],
      start: const Offset(50, 400),
      end: const Offset(300, 400),
      walls: [
        const Rect.fromLTWH(0, 0, 400, 350), // Top wall
        const Rect.fromLTWH(0, 450, 400, 350), // Bottom wall
        const Rect.fromLTWH(0, 350, 30, 100), // Left wall
        const Rect.fromLTWH(320, 350, 80, 100), // Right wall
      ],
    ),
    // Level 2: L-shape
    LevelData(
      id: 2,
      paths: [],
      start: const Offset(50, 600),
      end: const Offset(300, 300),
      walls: [
        const Rect.fromLTWH(0, 0, 400, 250), // Top wall
        const Rect.fromLTWH(0, 650, 400, 150), // Bottom wall
        const Rect.fromLTWH(0, 250, 30, 400), // Left wall
        const Rect.fromLTWH(320, 250, 80, 300), // Right wall
        const Rect.fromLTWH(100, 350, 220, 300), // Middle block
      ],
    ),
    // Level 3: Narrow Path
    LevelData(
      id: 3,
      paths: [],
      start: const Offset(50, 50),
      end: const Offset(350, 750),
      walls: [
        const Rect.fromLTWH(0, 100, 350, 20), // Top-left block
        const Rect.fromLTWH(50, 200, 350, 20), // Second block
        const Rect.fromLTWH(0, 300, 350, 20),
        const Rect.fromLTWH(50, 400, 350, 20),
        const Rect.fromLTWH(0, 500, 350, 20),
        const Rect.fromLTWH(50, 600, 350, 20),
        const Rect.fromLTWH(0, 700, 350, 20),
      ],
    ),
  ];

  static LevelData get(int id) {
    if (id < 1) return allLevels[0];
    if (id > allLevels.length) {
      // Procedural fallback or just loop?
      return allLevels[(id - 1) % allLevels.length];
    }
    return allLevels[id - 1];
  }
}
