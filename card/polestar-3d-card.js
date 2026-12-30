if (!customElements.get("model-viewer")) await import("./model-viewer.js");
const base = new URL(".", import.meta.url);
class Polestar extends HTMLElement {
  disconnectedCallback() {
    this.ob?.disconnect();
  }
  connectedCallback() {
    if (this.ob) this.ob.observe(this.el("model-viewer"));
  }
  tr(fr, en) {
    return this.cfg.language === "fr" ? fr : en;
  }
  setConfig(c) {
    if (c.demo === false && !/^[a-z0-9_]+$/.test(c.vehicle_prefix || ""))
      throw Error("Set vehicle_prefix first");
    this.demo = c.demo !== false;
    this.cfg = { ...c, commands: !this.demo && c.commands === true };
    const r = this.shadowRoot || this.attachShadow({ mode: "open" });
    r.innerHTML = `<style>
:host{display:block;container-type:inline-size;color:white;font-family:system-ui,sans-serif}
main{position:relative;isolation:isolate;overflow:hidden;border-radius:18px;background:#152332 url("${base}hiver.png") center/cover;height:clamp(480px,65cqw,88vh);text-shadow:0 1px 6px #081323}
main:before{content:"";position:absolute;inset:0;background:linear-gradient(#061120d9,transparent 44%,transparent 68%,#08111ef5);pointer-events:none}
header,footer{position:absolute;left:4%;right:4%;display:flex;justify-content:space-between;pointer-events:none}
header{top:5%;font-size:clamp(13px,1.7cqw,21px)}
b{font-size:1.9em;font-weight:450;display:block}small{font-size:.92em}aside{text-align:right}
strong{display:block;font-weight:450;font-size:2.5em;margin-top:.28em}
progress{display:block;accent-color:#ff923e;width:9em;height:8px;margin:3px 0 6px}
model-viewer{position:absolute;inset:16% 0 auto;width:100%;height:70%;--progress-bar-color:#ff933c}
footer{bottom:0;left:0;right:0;pointer-events:auto;background:#101925ed;border-top:1px solid #ffffff32}
button{color:white;background:none;border:none;flex:1;font:inherit;padding:13px 0;cursor:pointer;font-size:clamp(12px,1.6cqw,18px)}
button:hover{background:#ffffff15}button:disabled{opacity:.5}ha-icon{display:block;margin:0 auto 6px;color:#ffa454}
output{position:absolute;bottom:15%;left:0;width:100%;text-align:center;font-size:14px;pointer-events:none}
@container(max-width:600px){main{height:clamp(515px,135cqw,660px)}model-viewer{top:22%;height:60%}header{font-size:14px}output{bottom:19%}strong{font-size:2em}}
button.spot{border-radius:50%;display:grid;place-items:center;padding:0;width:42px;height:42px;color:white;border:1px solid #fffc;background:#102034c9;box-shadow:0 2px 9px #0006;transition:opacity .18s}
button.spot:disabled{opacity:.83}
button.spot:not(:disabled):hover,button.spot.active{background:#aa4900}
button.spot:not([data-visible]){visibility:hidden;pointer-events:none;opacity:0}
@container(max-width:540px){button.spot{width:33px;height:33px}}
</style><main><model-viewer src="${base}demo.glb" alt="Electric car" camera-controls disable-pan camera-orbit="53deg 79deg 66%" min-camera-orbit="auto 20deg 55%" max-camera-orbit="auto 90deg 160%" shadow-intensity="2" environment-image="${base}reflets.hdr" exposure="0.89" interaction-prompt="none"></model-viewer>
<header><div><b>Polestar 2</b><span id="loc"></span><strong id="bat"></strong><progress max="100"></progress><small id="range"></small></div><aside><b id="temp"></b><span id="charge"></span></aside></header>
<output>${this.tr("Glisser pour pivoter", "Drag to rotate")} · 360° · v1.0</output><footer></footer></main>`;
    this.el = (s) => r.querySelector(s);
    this.ob?.disconnect();
    const mv = this.el("model-viewer");
    let last;
    this.ob = new ResizeObserver(() => {
      let small = mv.clientWidth / mv.clientHeight < 1.75;
      if (last !== small) {
        last = small;
        mv.cameraOrbit = small ? "53deg 79deg 92%" : "53deg 79deg 66%";
      }
    });
    this.ob.observe(mv);
    this.el("model-viewer").addEventListener(
      "error",
      () =>
        (this.el("output").textContent = this.tr(
          "Modèle inaccessible",
          "Model unavailable",
        )),
    );
    if (c.model && /^[a-zA-Z0-9_-]+[.]glb$/.test(c.model))
      mv.src = new URL(c.model, base).href;
    this.spots = [];
    const icons = [
      "M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3 M12 14v3",
      "M2 17v-5l5-1 4-4h6l5 6v4h-3m-4 0H9m-4 0H2 M17 7l5-5 M9 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0 M19 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0",
      "M6 20C12 13 1 12 7 4 M12 20C18 13 7 12 13 4 M18 20C24 13 13 12 19 4",
      "M14 2 5 14h6l-1 8 9-13h-6z",
    ];
    for (const [i, p, n] of [
      [0, "2 2 .2", "1 0 0"],
      [0, "-2 2 .2", "-1 0 0"],
      [1, "0 1.9 -5", "0 .12 -1"],
      [2, "0 2.7 1.8", "0 .45 1"],
      [3, "2 2 -3.5", "1 0 -.18"],
    ]) {
      if (this.cfg.hotspots === false) continue;
      const b = document.createElement("button");
      b.className = "spot";
      b.slot = "hotspot-" + this.spots.length;
      const point = c.points?.[this.spots.length];
      b.dataset.position =
        Array.isArray(point) &&
        point.length === 3 &&
        point.every(Number.isFinite)
          ? point.join(" ")
          : p;
      b.dataset.normal = n;
      b.dataset.visibilityAttribute = "visible";
      b.innerHTML =
        '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="' +
        icons[i] +
        '"/></svg>';
      b.onclick = (e) => {
        e.stopPropagation();
        this.act(i);
      };
      this.spots.push([b, i]);
      mv.append(b);
    }
    this.keys = [
      "lock.lock",
      "button.unlock_trunk",
      "switch.climate",
      "switch.charging",
    ];
    this.keys.forEach((k, i) => {
      const b = document.createElement("button");
      b.disabled = true;
      b.innerHTML =
        '<ha-icon icon="mdi:' +
        ["lock-outline", "car-back", "fan", "ev-station"][i] +
        '"></ha-icon><span></span>';
      b.onclick = () => this.act(i);
      this.el("footer").append(b);
    });
    this.hass = this.raw || { states: {} };
  }
  id(k) {
    return k.replace(".", "." + this.cfg.vehicle_prefix + "_");
  }
  state(k) {
    return this.h.states[this.id(k)]?.state;
  }
  set hass(h) {
    this.raw = h;
    this.h = h;
    if (!this.el) return;
    if (this.demo) {
      const states = {};
      for (const [key, state] of Object.entries({
        "sensor.battery_level": "72",
        "sensor.range": "268",
        "sensor.outside_temperature": "-4",
        "sensor.charging_power": "6200",
        "lock.lock": "locked",
        "binary_sensor.available": "on",
        "binary_sensor.charging": "on",
        "switch.climate": "off",
        "button.unlock_trunk": "unknown",
      }))
        states[this.id(key)] = { state };
      h = { states };
      this.h = h;
    }
    const s = (k) => this.state(k),
      val = (k, u, d = 0) => {
        let v = s("sensor." + k);
        return Number.isFinite(+v)
          ? (+v).toLocaleString(this.tr("fr-CA", "en-CA"), {
              maximumFractionDigits: d,
            }) +
              " " +
              u
          : "—";
      };
    const put = (q, v) => {
      if (this.el(q).textContent !== v) this.el(q).textContent = v;
    };
    let lock = s("lock.lock"),
      on = s("switch.climate") === "on",
      charging = s("binary_sensor.charging") === "on";
    put(
      "#loc",
      (this.demo ? "DEMO · " : "") +
        (s("device_tracker.location") === "home"
          ? this.tr("Maison · ", "Home · ")
          : "") +
        ({
          locked: this.tr("Verrouillée", "Locked"),
          unlocked: this.tr("Déverrouillée", "Unlocked"),
        }[lock] || this.tr("État inconnu", "Unknown")),
    );
    put("#bat", val("battery_level", "%"));
    this.el("progress").value = +s("sensor.battery_level") || 0;
    put("#range", val("range", "km"));
    put("#temp", val("outside_temperature", "°C", 1));
    let w = +s("sensor.charging_power");
    put(
      "#charge",
      charging
        ? this.tr("En charge", "Charging") +
            (isFinite(w)
              ? " · " +
                (w / 1000).toFixed(2).replace(".", this.tr(",", ".")) +
                " kW"
              : "")
        : s("binary_sensor.plugged_in") === "on"
          ? this.tr("Branchée", "Plugged in")
          : "",
    );
    this.shadowRoot.querySelectorAll("footer button").forEach((b, i) => {
      b.querySelector("span").textContent = [
        lock === "locked"
          ? this.tr("Déverrouiller", "Unlock")
          : lock === "unlocked"
            ? this.tr("Verrouiller", "Lock")
            : this.tr("Serrure", "Lock"),
        this.tr("Coffre", "Trunk"),
        on
          ? this.tr("Arrêter", "Stop")
          : this.tr("Préchauffer", "Precondition"),
        this.tr("Recharge", "Charging"),
      ][i];
      b.disabled =
        this.demo ||
        (this.cfg.commands !== true && i !== 3) ||
        !h.states[this.id(i === 3 ? "sensor.charging_power" : this.keys[i])] ||
        s(i === 3 ? "sensor.charging_power" : this.keys[i]) === "unavailable" ||
        (i === 0 && !["locked", "unlocked"].includes(lock)) ||
        (i === 2 && !["on", "off"].includes(s(this.keys[i]))) ||
        (i !== 3 && (s("binary_sensor.available") !== "on" || !!this.busy));
    });
    this.spots.forEach(([b, i]) => {
      const f = this.el("footer").children[i];
      b.disabled = f.disabled;
      const label =
        f.textContent +
        (i !== 3 && this.cfg.commands !== true
          ? this.tr(" · lecture seule", " · read only")
          : "");
      b.title = label;
      b.setAttribute("aria-label", label);
      b.classList.toggle("active", (i === 2 && on) || (i === 3 && charging));
    });
  }
  async act(i) {
    if (this.demo) return;
    if (this.el("footer").children[i].disabled) return;
    if (i === 3)
      return this.dispatchEvent(
        new CustomEvent("hass-more-info", {
          detail: { entityId: this.id("sensor.charging_power") },
          bubbles: true,
          composed: true,
        }),
      );
    if (!this.h?.callService || this.busy || this.cfg.commands !== true) return;
    let k = this.keys[i],
      v = this.state(k),
      [d] = k.split("."),
      a = [
        v === "locked" ? "unlock" : "lock",
        "press",
        v === "on" ? "turn_off" : "turn_on",
      ][i];
    if (
      !confirm(
        [
          a === "lock"
            ? this.tr("Verrouiller les portes ?", "Lock doors?")
            : this.tr("Déverrouiller les portes ?", "Unlock doors?"),
          this.tr("Déverrouiller le coffre ?", "Unlock trunk?"),
          a === "turn_on"
            ? this.tr(
                "Démarrer le préconditionnement ?",
                "Start preconditioning?",
              )
            : this.tr(
                "Arrêter le préconditionnement ?",
                "Stop preconditioning?",
              ),
        ][i],
      )
    )
      return;
    this.busy = true;
    this.hass = this.h;
    let o = this.el("output");
    o.textContent = this.tr("Envoi…", "Sending…");
    try {
      await this.h.callService(d, a, { entity_id: this.id(k) });
      o.textContent = this.tr(
        "Demande envoyée · vérifier sur la voiture",
        "Sent · check vehicle",
      );
    } catch {
      o.textContent = this.tr("Échec de la commande", "Command failed");
    }
    setTimeout(() => {
      this.busy = false;
      this.hass = this.h;
      o.textContent = this.tr(
        "Glisser pour pivoter · 360° · v1.0",
        "Drag to rotate · 360° · v1.0",
      );
    }, 8000);
  }
}
if (!customElements.get("polestar-3d-card"))
  customElements.define("polestar-3d-card", Polestar);
