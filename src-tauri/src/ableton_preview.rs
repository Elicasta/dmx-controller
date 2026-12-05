//! Loopback preview-only receiver. Never owns or writes a DMX output.
use serde::{Deserialize, Serialize};
use std::{net::UdpSocket, sync::{Arc, Mutex}, thread, time::{Duration, Instant}};

#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub struct PreviewFixture { universe: u16, address: u16, footprint: u16, rgb: [u8; 3] }

#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub struct PreviewFrame { version: u8, fixtures: Vec<PreviewFixture> }

fn decode(bytes: &[u8]) -> Option<PreviewFrame> {
    if bytes.len() > 60_000 { return None; }
    let frame: PreviewFrame = serde_json::from_slice(bytes).ok()?;
    if frame.version != 1 || frame.fixtures.len() > 512 { return None; }
    let mut occupied = std::collections::HashSet::new();
    for f in &frame.fixtures {
        if f.universe == 0 || f.universe > 32768 || f.address == 0 || f.footprint == 0 ||
           u32::from(f.address) + u32::from(f.footprint) - 1 > 512 { return None; }
        for channel in f.address..f.address + f.footprint {
            if !occupied.insert((f.universe, channel)) { return None; }
        }
    }
    Some(frame)
}

pub struct AbletonPreview { latest: Arc<Mutex<Option<(Instant, PreviewFrame)>>> }
impl AbletonPreview {
    pub fn new() -> Self {
        let latest = Arc::new(Mutex::new(None));
        let worker = Arc::clone(&latest);
        thread::spawn(move || {
            let Ok(socket) = UdpSocket::bind(("127.0.0.1", 47779)) else { return; };
            let mut bytes = [0u8; 65535];
            while let Ok((n, peer)) = socket.recv_from(&mut bytes) {
                if !peer.ip().is_loopback() { continue; }
                if let Some(frame) = decode(&bytes[..n]) {
                    if let Ok(mut state) = worker.lock() { *state = Some((Instant::now(), frame)); }
                }
            }
        });
        Self { latest }
    }
    fn snapshot(&self) -> Option<PreviewFrame> {
        let state = self.latest.lock().ok()?;
        let (received, frame) = state.as_ref()?;
        if received.elapsed() > Duration::from_millis(750) { return None; }
        Some(frame.clone())
    }
}
#[tauri::command]
pub fn ableton_preview_frame(preview: tauri::State<'_, AbletonPreview>) -> Option<PreviewFrame> { preview.snapshot() }

#[cfg(test)]
mod tests {
    use super::*;
    #[test] fn valid_and_invalid() {
        assert!(decode(br#"{"version":1,"fixtures":[{"universe":1,"address":510,"footprint":3,"rgb":[1,2,3]}]}"#).is_some());
        assert!(decode(br#"{"version":1,"fixtures":[{"universe":1,"address":511,"footprint":3,"rgb":[1,2,3]}]}"#).is_none());
        assert!(decode(br#"{"version":1,"fixtures":[{"universe":1,"address":1,"footprint":3,"rgb":[1,2,3]},{"universe":1,"address":3,"footprint":1,"rgb":[1,2,3]}]}"#).is_none());
        assert!(decode(br#"{"version":2,"fixtures":[]}"#).is_none());
    }
}
