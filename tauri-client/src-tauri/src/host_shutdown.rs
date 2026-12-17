use std::process::Child;
use std::time::{Duration, Instant};

pub fn wait_for_exit(child: &mut Child, grace: Duration) {
    let until = Instant::now() + grace;
    loop {
        if child.try_wait().ok().flatten().is_some() {
            break;
        }
        if Instant::now() >= until {
            let _ = child.kill();
            let _ = child.wait();
            break;
        }
        std::thread::sleep(Duration::from_millis(50));
    }
}

#[cfg(all(test, unix))]
mod tests {
    use super::*;
    use std::process::{Command, Stdio};

    fn assert_reaped(mut child: Child, grace: Duration) {
        let pid = child.id() as libc::pid_t;
        wait_for_exit(&mut child, grace);
        let mut status = 0;
        let result = unsafe { libc::waitpid(pid, &mut status, libc::WNOHANG) };
        let error = std::io::Error::last_os_error().raw_os_error();
        if result == 0 {
            let _ = child.kill();
            let _ = child.wait();
        }
        assert_eq!(
            result, -1,
            "Managed shutdown returned before reaping its child"
        );
        assert_eq!(error, Some(libc::ECHILD));
    }

    #[test]
    fn graceful_exit_reaps_the_owned_child() {
        let child = Command::new("/bin/sh")
            .args(["-c", "exit 7"])
            .stdin(Stdio::null())
            .stdout(Stdio::null())
            .stderr(Stdio::null())
            .spawn()
            .unwrap();
        assert_reaped(child, Duration::from_secs(5));
    }

    #[test]
    fn forced_exit_reaps_before_returning() {
        let child = Command::new("/bin/sh")
            .args(["-c", "exec /bin/sleep 60"])
            .stdin(Stdio::null())
            .stdout(Stdio::null())
            .stderr(Stdio::null())
            .spawn()
            .unwrap();
        assert_reaped(child, Duration::ZERO);
    }
}
