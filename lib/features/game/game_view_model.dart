import 'package:flutter/material.dart';
import 'package:vibration/vibration.dart';
import '../../core/constants/levels.dart';
import '../../core/services/storage_service.dart';

enum GameStatus { playing, failed, levelComplete, paused }

class GameViewModel extends ChangeNotifier {
  late LevelData _currentLevelData;
  late Offset _currentPos;
  late Offset _startPos;
  GameStatus _status = GameStatus.playing;
  int _levelId;

  LevelData get levelData => _currentLevelData;
  Offset get currentPos => _currentPos;
  GameStatus get status => _status;
  int get levelId => _levelId;

  GameViewModel({required int levelId}) : _levelId = levelId {
    _initLevel(levelId);
  }

  void _initLevel(int levelId) {
    _currentLevelData = Levels.get(levelId);
    _startPos = _currentLevelData.start;
    _currentPos = _startPos;
    _status = GameStatus.playing;
    notifyListeners();
  }

  void updatePosition(Offset newPos) {
    if (_status != GameStatus.playing) return;

    // Check collision with walls
    bool collided = false;
    for (var wall in _currentLevelData.walls) {
      if (wall.contains(newPos)) {
        collided = true;
        break;
      }
    }

    if (collided) {
      _status = GameStatus.failed;
      Vibration.vibrate(duration: 50, amplitude: 128);
      notifyListeners();
    } else {
      _currentPos = newPos;

      // Check if goal reached
      final distToGoal = (_currentPos - _currentLevelData.end).distance;
      if (distToGoal < 20.0) {
        _status = GameStatus.levelComplete;
        _saveProgress();
        notifyListeners();
      } else {
        notifyListeners();
      }
    }
  }

  void resetLevel() {
    _currentPos = _startPos;
    _status = GameStatus.playing;
    notifyListeners();
  }

  void nextLevel() {
    _levelId++;
    _initLevel(_levelId);
  }

  Future<void> _saveProgress() async {
    await StorageService.updateMaxLevel(_levelId + 1);
    await StorageService.setLevel(_levelId + 1);
  }
}
