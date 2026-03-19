import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:tinymaze/features/game/game_view_model.dart';
import 'package:tinymaze/core/constants/levels.dart';
import 'package:tinymaze/core/services/storage_service.dart';

class GameScreen extends StatelessWidget {
  final int? startLevel;
  const GameScreen({super.key, this.startLevel});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final colorScheme = theme.colorScheme;
    final initialLevel = startLevel ?? StorageService.currentLevel();
    
    return ChangeNotifierProvider(
      create: (_) => GameViewModel(levelId: initialLevel),
      child: Scaffold(
        backgroundColor: colorScheme.surface,
        appBar: AppBar(
          backgroundColor: Colors.transparent,
          elevation: 0,
          foregroundColor: colorScheme.onSurface,
          title: Consumer<GameViewModel>(
            builder: (_, vm, __) => Text('Level ${vm.levelId}'),
          ),
          centerTitle: true,
        ),
        body: Consumer<GameViewModel>(
          builder: (context, viewModel, child) {
            return Stack(
              children: [
                // Maze and Dot
                GestureDetector(
                  onPanStart: (details) => viewModel.updatePosition(details.localPosition),
                  onPanUpdate: (details) => viewModel.updatePosition(details.localPosition),
                  child: CustomPaint(
                    painter: MazePainter(
                      levelData: viewModel.levelData,
                      currentPos: viewModel.currentPos,
                      colorScheme: colorScheme,
                    ),
                    size: Size.infinite,
                  ),
                ),
                
                // Overlay for Fail/Success
                if (viewModel.status == GameStatus.failed)
                  _buildOverlay(
                    context,
                    'TOUCH!',
                    'You hit the wall.',
                    Icons.warning_amber_rounded,
                    colorScheme.error,
                    'Try Again',
                    () => viewModel.resetLevel(),
                  ),
                
                if (viewModel.status == GameStatus.levelComplete)
                  _buildOverlay(
                    context,
                    'COMPLETE!',
                    'Perfect control.',
                    Icons.check_circle_outline_rounded,
                    colorScheme.primary,
                    'Next Level',
                    () => viewModel.nextLevel(),
                  ),
              ],
            );
          },
        ),
      ),
    );
  }

  Widget _buildOverlay(
    BuildContext context, 
    String title, 
    String subtitle, 
    IconData icon,
    Color color,
    String buttonText,
    VoidCallback onButtonTap,
  ) {
    final theme = Theme.of(context);
    return Container(
      color: theme.colorScheme.surface.withOpacity(0.85),
      child: Center(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Icon(icon, size: 80, color: color),
            const SizedBox(height: 16),
            Text(
              title,
              style: theme.textTheme.headlineMedium?.copyWith(
                color: color,
                fontWeight: FontWeight.bold,
                letterSpacing: 2,
              ),
            ),
            const SizedBox(height: 8),
            Text(
              subtitle,
              style: theme.textTheme.bodyMedium?.copyWith(
                color: theme.colorScheme.onSurface.withOpacity(0.6),
              ),
            ),
            const SizedBox(height: 32),
            ElevatedButton(
              onPressed: onButtonTap,
              style: ElevatedButton.styleFrom(
                backgroundColor: color,
                foregroundColor: Colors.white,
                padding: const EdgeInsets.symmetric(horizontal: 48, vertical: 16),
                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
              ),
              child: Text(buttonText),
            ),
            const SizedBox(height: 16),
            TextButton(
              onPressed: () => Navigator.pop(context),
              child: const Text('Back to Menu'),
            ),
          ],
        ),
      ),
    );
  }
}

class MazePainter extends CustomPainter {
  final LevelData levelData;
  final Offset currentPos;
  final ColorScheme colorScheme;

  MazePainter({
    required this.levelData,
    required this.currentPos,
    required this.colorScheme,
  });

  @override
  void paint(Canvas canvas, Size size) {
    // Draw walls
    final wallPaint = Paint()
      ..color = colorScheme.onSurface.withOpacity(0.15)
      ..style = PaintingStyle.fill;

    for (var wall in levelData.walls) {
      canvas.drawRect(wall, wallPaint);
    }

    // Draw End Goal
    final goalPaint = Paint()
      ..color = colorScheme.secondary
      ..style = PaintingStyle.fill;
    
    canvas.drawCircle(levelData.end, 15, goalPaint);
    canvas.drawCircle(levelData.end, 10, Paint()..color = Colors.white.withOpacity(0.5));

     // Draw Start Point
    final startPaint = Paint()
      ..color = colorScheme.primary.withOpacity(0.4)
      ..style = PaintingStyle.fill;
    canvas.drawCircle(levelData.start, 12, startPaint);

    // Draw Player Dot
    final playerPaint = Paint()
      ..color = colorScheme.primary
      ..style = PaintingStyle.fill;
    
    // Smooth trail effect (simplified)
    canvas.drawCircle(currentPos, 8, playerPaint);
    
    // Optional glow
    canvas.drawCircle(
      currentPos, 
      12, 
      Paint()..color = colorScheme.primary.withOpacity(0.2)..maskFilter = const MaskFilter.blur(BlurStyle.normal, 4)
    );
  }

  @override
  bool shouldRepaint(covariant MazePainter oldDelegate) {
    return oldDelegate.currentPos != currentPos;
  }
}
