use std::process::Command;

#[test]
fn built_server_starts_and_reports_the_scaffold_greeting() {
    let result = Command::new(env!("CARGO_BIN_EXE_server"))
        .output()
        .expect("built server should launch");

    assert!(result.status.success());
    assert_eq!(result.stdout, b"Hello, world!\n");
    assert!(result.stderr.is_empty());
}
