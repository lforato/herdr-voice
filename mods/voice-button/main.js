// A floating mic button for the `voice` mod, placed by the layout
// (layouts/main-mic.json: "floating" on the "main" block, bottom right).
// Click: record to the clipboard. While dictating (shared "voice.active"),
// it pulses red; click again to finish (shared "voice.finish", which the
// voice popup watches).
import { View, div, svg } from "gpui-kit";
import { run, theme, shared, setShared } from "herdr";

export default class VoiceButton extends View {
  render(cx) {
    const t = theme();
    const live = Boolean(shared("voice.active"));
    // Herdr draws the floating frame around this and pads it 5 px above and below
    // only; the 5 px side padding here makes that an even border around the button.
    // (The frame can't be removed or recolored on a floating block.)
    return div()
      .id("voice-button")
      .px(5)
      .child(div()
        .id("voice-button-face")
        .w(44)
        .h(34)
        .flex()
        .items_center()
        .justify_center()
        .rounded(7)
        // Idle: the theme's primary-button colors. Recording: red, pulsing.
        .bg(live ? t.blocked : t.solid)
        .text_color(live ? "#ffffff" : t.solid_foreground)
        .when(live, (el) => el.loop("opacity", { from: 0.55, to: 1, period: 1000 }))
        .hover((s) => s.opacity(0.85))
        .on_click((_e, cx) => {
          cx.stop_propagation();
          if (live) setShared("voice.finish", Date.now());
          else run("mod.open", { name: "voice" });
        })
        .child(svg("mods/voice-button/mic.svg").size(20)));
  }
}
