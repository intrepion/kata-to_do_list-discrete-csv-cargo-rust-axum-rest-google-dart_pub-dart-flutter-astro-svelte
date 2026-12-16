import 'package:client/main.dart' as app;
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  testWidgets('the app entry builds a centered greeting in the real scaffold', (
    tester,
  ) async {
    app.main();
    await tester.pumpAndSettle();

    expect(find.byType(app.MainApp), findsOneWidget);
    expect(find.byType(MaterialApp), findsOneWidget);
    final scaffold = find.byType(Scaffold);
    final greeting = find.text('Hello World!');
    expect(scaffold, findsOneWidget);
    expect(
      find.descendant(of: scaffold, matching: greeting),
      findsOneWidget,
    );
    expect(tester.getCenter(greeting), tester.getCenter(scaffold));
    expect(tester.takeException(), isNull);
  });
}
