"""Odd Archive engine v3 (adds moving clips, sub-shots, depth parallax, labels/arrows; title card optional): real images, slow pan/zoom, word-by-word captions, hook on frame 1,
Chatterbox Turbo narration cloned from voices/narrator.wav, Whisper word timing.
Usage: python3 engine.py path/to/spec.json [--stills]
spec: {slug, accent:[r,g,b], title:{top, big}  (shown from frame 1 of beat 0),
       beats:[{say, show?, img, mode:"full"|"card", focus:[x,y], move:"in"|"out"|"left"|"right",
               archival:bool, stat:{big, sub?}}]}
- say: what the narrator reads (spell numbers out). show: caption text if it differs (digits).
- img paths are relative to the spec folder. "full" = fills the screen (needs >=1000px images);
  "card" = framed photo on a blurred background (use for small/old photos and maps).
v3 additions (all optional, per beat or per shot):
- clip: "clips/x.webm" (+ clip_start sec, speed e.g. 0.8): real moving footage instead of img.
  mode "full" crops it to fill 9:16 (focus x picks the crop); mode "card" shows it full-width on a blurred copy.
- shots: [{img|clip, mode, focus, move, archival, clip_start, speed, w}] - several cuts inside one beat
  (time split by weight w, default equal). Captions/stat/label/arrow stay on the beat's timeline.
- move: "parallax" = 2.5D depth camera move on a still (Depth-Anything-V2-Small; depth cached next to the image).
- label: {"text": "Colorado River", "at": [x, y], "t": 0.3}  pin + tag popping in at t sec (x,y = fraction of frame).
- arrow: {"from": [x, y], "to": [x, y], "t": 0.2}  arrow that draws itself.
- Leave out spec["title"] (recommended): no title card, the hook starts on frame 1.
"""
import sys, os, json, math, re, subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageOps, ImageEnhance

W, H, FPS = 1080, 1920, 30
HERE = os.path.dirname(os.path.abspath(__file__))
TTS = os.path.join(os.path.dirname(HERE), "tts")
VOICE, SPEED = "am_michael", 1.12
MIN_LEN = float(os.environ.get("MIN_LEN", 61.5)); TAIL = float(os.environ.get("TAIL", 0))
ANTON = "/usr/share/fonts/truetype/google-fonts/ofl/anton/Anton-Regular.ttf"
INTER = "/usr/share/fonts/opentype/inter/Inter-Bold.otf"
_fc = {}
def F(p, s):
    if (p, s) not in _fc: _fc[(p, s)] = ImageFont.truetype(p, s)
    return _fc[(p, s)]
def clamp(x, a=0., b=1.): return max(a, min(b, x))
def ease(x): x = clamp(x); return 1 - (1 - x) ** 3
def smooth(x): x = clamp(x); return x * x * (3 - 2 * x)

# ---------- image prep ----------
def vignette(size, strength=0.55):
    w, h = size
    y, x = np.ogrid[:h, :w]
    d = np.sqrt(((x - w / 2) / (w / 2)) ** 2 + ((y - h / 2) / (h / 2)) ** 2)
    return np.clip(1 - strength * np.clip(d - 0.45, 0, None) ** 1.4, 0, 1)[..., None]

def grade(im, archival):
    im = im.convert("RGB")
    if archival:
        g = ImageOps.autocontrast(im.convert("L"), cutoff=1)
        im = ImageOps.colorize(g, (22, 16, 10), (246, 232, 205), mid=(140, 115, 85))
        im = ImageEnhance.Contrast(im).enhance(1.1)
    else:
        im = ImageEnhance.Color(im).enhance(1.12)
        im = ImageEnhance.Contrast(im).enhance(1.06)
    return im

def cover(im, w, h):
    s = max(w / im.width, h / im.height)
    im = im.resize((math.ceil(im.width * s), math.ceil(im.height * s)), Image.LANCZOS)
    x, y = (im.width - w) // 2, (im.height - h) // 2
    return im.crop((x, y, x + w, y + h))

PAD = 1.18  # canvas bigger than frame for motion
def build_canvas(path, mode, archival, focus, compact=False):
    im = Image.open(path)
    im = grade(im, archival)
    cw, ch = int(W * PAD), int(H * PAD)
    if mode == "full":
        s = max(cw / im.width, ch / im.height)
        big = im.resize((math.ceil(im.width * s), math.ceil(im.height * s)), Image.LANCZOS)
        fx, fy = focus
        x = int(clamp(fx * big.width - cw / 2, 0, big.width - cw)); y = int(clamp(fy * big.height - ch / 2, 0, big.height - ch))
        can = big.crop((x, y, x + cw, y + ch))
    else:  # card: blurred fill + framed photo
        bg = cover(im, cw // 4, ch // 4).filter(ImageFilter.GaussianBlur(10)).resize((cw, ch), Image.BILINEAR)
        bg = ImageEnhance.Brightness(bg).enhance(0.45)
        maxw, maxh = int(cw * 0.72), int(ch * (0.32 if compact else 0.42))  # compact: leave room for title/stat
        s = min(maxw / im.width, maxh / im.height)
        ph = im.resize((int(im.width * s), int(im.height * s)), Image.LANCZOS)
        border = 14
        frame = Image.new("RGB", (ph.width + 2 * border, ph.height + 2 * border), (238, 228, 208))
        frame.paste(ph, (border, border))
        sh = Image.new("RGBA", (frame.width + 80, frame.height + 80), (0, 0, 0, 0))
        ImageDraw.Draw(sh).rectangle((40, 40, 40 + frame.width, 40 + frame.height), fill=(0, 0, 0, 170))
        sh = sh.filter(ImageFilter.GaussianBlur(22))
        can = bg.convert("RGBA")
        cx, cy = (cw - frame.width) // 2, int(ch * (0.47 if compact else 0.43) - frame.height / 2)
        can.alpha_composite(sh, (cx - 40 + 10, cy - 40 + 16))
        can.paste(frame, (cx, cy))
        can = can.convert("RGB")
    arr = np.asarray(can).astype(np.float32) * vignette(can.size)
    # top/bottom darkening for text legibility
    yy = np.linspace(0, 1, can.height)[:, None, None]
    shade = 1 - 0.45 * np.clip((0.22 - yy) / 0.22, 0, 1) - 0.35 * np.clip((yy - 0.62) / 0.38, 0, 1)
    return Image.fromarray(np.clip(arr * shade, 0, 255).astype(np.uint8))

def camera(can, t, D, move):
    p = smooth(t / D)
    cw, ch = can.size
    z0, z1 = {"in": (1.0, 1.13), "out": (1.13, 1.0)}.get(move, (1.08, 1.08))
    z = z0 + (z1 - z0) * p
    vw, vh = (cw / PAD) / z, (ch / PAD) / z
    cx, cy = cw / 2, ch / 2
    span_x = (cw - vw) / 2
    if move == "left": cx += span_x * (0.8 - 1.6 * p)
    if move == "right": cx -= span_x * (0.8 - 1.6 * p)
    box = (cx - vw / 2, cy - vh / 2, cx + vw / 2, cy + vh / 2)
    return can.resize((W, H), Image.BILINEAR, box=box)

# ---------- text ----------
def outlined(d, xy, text, font, fill, stroke=9, anchor="mm"):
    d.text((xy[0] + 4, xy[1] + 6), text, font=font, fill=(0, 0, 0, 120), anchor=anchor, stroke_width=stroke, stroke_fill=(0, 0, 0, 120))
    d.text(xy, text, font=font, fill=fill, anchor=anchor, stroke_width=stroke, stroke_fill=(0, 0, 0, 255))

def fit(text, path, size, maxw):
    d = ImageDraw.Draw(Image.new("L", (1, 1)))
    while size > 40 and d.textlength(text, font=F(path, size)) > maxw: size -= 4
    return F(path, size)

def caption_groups(words):
    """words: [(text, start, end)] -> groups of <=3 words, break after punctuation."""
    groups, cur = [], []
    for w in words:
        cur.append(w)
        if len(cur) == 3 or re.search(r"[.,!?;:—]$", w[0]) or (len(cur) == 2 and len(cur[0][0] + w[0]) > 14):
            groups.append(cur); cur = []
    if cur: groups.append(cur)
    return groups

NARRATOR = os.path.join(HERE, "voices", "narrator.wav")
def synth(text, engine, voice):
    """Return (mono float32 audio, sr). chatterbox: Turbo cloned from voices/narrator.wav, sentence chunks."""
    if engine == "kokoro":
        from kokoro_onnx import Kokoro
        k = Kokoro(os.path.join(TTS, "kokoro.onnx"), os.path.join(TTS, "voices.bin"))
        return k.create(text, voice=voice, speed=SPEED, lang="en-gb" if voice[0] == "b" else "en-us")
    import torch
    torch.set_num_threads(os.cpu_count() or 2)
    from chatterbox.tts_turbo import ChatterboxTurboTTS
    m = ChatterboxTurboTTS.from_pretrained(device="cpu")
    sents = re.split(r"(?<=[.!?])\s+", text.strip())
    chunks, cur = [], ""
    for snt in sents:
        if cur and len(cur) + len(snt) > 220: chunks.append(cur); cur = snt
        else: cur = (cur + " " + snt).strip()
    if cur: chunks.append(cur)
    out = []
    for i, c in enumerate(chunks):
        w = m.generate(c, audio_prompt_path=NARRATOR) if i == 0 else m.generate(c)
        w = w.squeeze().numpy().astype(np.float32)
        nz = np.where(np.abs(w) > 0.01)[0]
        if len(nz): w = w[max(0, nz[0] - 600): nz[-1] + 2400]
        out += [w, np.zeros(int(0.22 * m.sr), np.float32)]
    return np.concatenate(out), m.sr


# ---------- v3: clips, parallax, pointers ----------
_SHADE = None
def legibility(arr):
    """same vignette + top/bottom darkening that stills get, applied to a W x H frame (float array)."""
    global _SHADE
    if _SHADE is None:
        yy = np.linspace(0, 1, H)[:, None, None]
        _SHADE = vignette((W, H)) * (1 - 0.45 * np.clip((0.22 - yy) / 0.22, 0, 1) - 0.35 * np.clip((yy - 0.62) / 0.38, 0, 1))
    return np.clip(arr * _SHADE, 0, 255).astype(np.uint8)

def clip_frames(path, n, start, speed, mode, focus, archival):
    """yield n PIL frames (W x H) from a video file, starting at `start` sec, played at `speed`."""
    pr = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height:format=duration",
                         "-of", "json", path], capture_output=True, text=True)
    info = json.loads(pr.stdout); iw, ih = info["streams"][0]["width"], info["streams"][0]["height"]
    dur = float(info["format"].get("duration", 0) or 0)
    need = n / FPS * speed
    if dur and start + need > dur: start = max(0.0, dur - need)
    pts = f"setpts={1/speed:.4f}*PTS," if abs(speed - 1) > 1e-3 else ""
    grade_f = ",hue=s=0,colorchannelmixer=.393:.769:.189:0:.349:.686:.168:0:.272:.534:.131" if archival else ",eq=saturation=1.1:contrast=1.05"
    if mode == "full":
        s_ = max(W / iw, H / ih); sw, sh_ = int(np.ceil(iw * s_ / 2) * 2), int(np.ceil(ih * s_ / 2) * 2)
        x = int(clamp(focus[0] * sw - W / 2, 0, sw - W)); y = int(clamp(focus[1] * sh_ - H / 2, 0, sh_ - H))
        fc = f"[0:v]{pts}fps={FPS},scale={sw}:{sh_}:flags=lanczos,crop={W}:{H}:{x}:{y}{grade_f}[o]"
    else:
        fw = W; fh = int(round(ih * W / iw / 2) * 2)
        if fh > int(H * 0.62): fh = int(H * 0.62) // 2 * 2; fw = int(round(iw * fh / ih / 2) * 2)
        yo = int(H * 0.43 - fh / 2)
        fc = (f"[0:v]{pts}fps={FPS},split[a][b];[a]scale={W // 4}:{H // 4}:force_original_aspect_ratio=increase,crop={W // 4}:{H // 4},"
              f"boxblur=8:2,scale={W}:{H},eq=brightness=-0.25[bg];[b]scale={fw}:{fh}:flags=lanczos[fg];"
              f"[bg][fg]overlay=(W-w)/2:{yo}{grade_f}[o]")
    cmd = ["ffmpeg", "-loglevel", "error", "-stream_loop", "-1", "-ss", f"{start:.3f}", "-i", path, "-filter_complex", fc,
           "-map", "[o]", "-frames:v", str(n), "-f", "rawvideo", "-pix_fmt", "rgb24", "-"]
    pr = subprocess.Popen(cmd, stdout=subprocess.PIPE)
    last = None
    for _ in range(n):
        buf = pr.stdout.read(W * H * 3)
        if len(buf) < W * H * 3:
            if last is None: last = Image.new("RGB", (W, H))
            yield last; continue
        arr = np.frombuffer(buf, np.uint8).reshape(H, W, 3).astype(np.float32)
        last = Image.fromarray(legibility(arr)); yield last
    pr.stdout.close(); pr.wait()

_DEPTH = None
def depth_map(path):
    """Depth-Anything-V2-Small depth (0 far .. 1 near) for an image, cached as <img>.depth.png."""
    cache = path + ".depth.png"
    if os.path.exists(cache): return Image.open(cache).convert("L")
    global _DEPTH
    if _DEPTH is None:
        from transformers import pipeline
        _DEPTH = pipeline("depth-estimation", model="depth-anything/Depth-Anything-V2-Small-hf", device="cpu")
    im = Image.open(path).convert("RGB")
    dm = _DEPTH(im)["depth"].convert("L").resize(im.size, Image.BILINEAR)
    dm = ImageOps.autocontrast(dm.filter(ImageFilter.GaussianBlur(3)))
    dm.save(cache); return dm

class Parallax:
    """2.5D move: slow push-in while near pixels slide farther than far ones."""
    def __init__(self, can, path, mode, focus=(0.5, 0.5), amp=0.045):
        import cv2
        self.cv2 = cv2; self.can = np.asarray(can); cw, ch = can.size
        if mode == "full":
            dm = depth_map(path); w0, h0 = dm.size
            s_ = max(cw / w0, ch / h0); big = dm.resize((math.ceil(w0 * s_), math.ceil(h0 * s_)), Image.BILINEAR)
            x = int(clamp(focus[0] * big.width - cw / 2, 0, big.width - cw)); y = int(clamp(focus[1] * big.height - ch / 2, 0, big.height - ch))
            d = np.asarray(big.crop((x, y, x + cw, y + ch))).astype(np.float32) / 255
        else:
            d = np.zeros((ch, cw), np.float32)
        self.d = d; self.amp = amp; self.cw, self.ch = cw, ch
    def frame(self, t, D):
        cv2 = self.cv2; p = smooth(t / D)
        z = 1.02 + 0.10 * p
        vw, vh = (self.cw / PAD) / z, (self.ch / PAD) / z
        x0, y0 = self.cw / 2 - vw / 2, self.ch / 2 - vh / 2
        xs = x0 + (np.arange(W, dtype=np.float32) + 0.5) * vw / W; ys = y0 + (np.arange(H, dtype=np.float32) + 0.5) * vh / H
        mx, my = np.meshgrid(xs, ys)
        dd = cv2.remap(self.d, mx, my, cv2.INTER_LINEAR)
        k = (p - 0.5) * 2
        mx2 = mx - (dd - 0.5) * self.amp * vw * k
        my2 = my - (dd - 0.5) * self.amp * 0.35 * vh * k
        out = cv2.remap(self.can, mx2.astype(np.float32), my2.astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
        return Image.fromarray(out)

def draw_pointers(img, b, t, acc):
    d = ImageDraw.Draw(img)
    lb = b.get("label")
    if lb:
        a = ease((t - lb.get("t", 0.3)) / 0.25)
        if a > 0:
            x, y = lb["at"][0] * W, lb["at"][1] * H
            r = 16 * a
            d.ellipse((x - r - 6, y - r - 6, x + r + 6, y + r + 6), fill=(0, 0, 0, 150))
            d.ellipse((x - r, y - r, x + r, y + r), fill=acc + (255,))
            f = F(ANTON, 62); txt = lb["text"].upper(); tw = d.textlength(txt, font=f)
            bx = clamp(x - tw / 2 - 24, 30, W - tw - 78); by = y - 130
            lay = Image.new("RGBA", img.size, (0, 0, 0, 0)); ld = ImageDraw.Draw(lay)
            ld.rounded_rectangle((bx, by, bx + tw + 48, by + 92), 18, fill=(15, 15, 15, 225), outline=acc + (255,), width=4)
            ld.text((bx + 24, by + 46), txt, font=f, fill=(255, 255, 255, 255), anchor="lm")
            ld.line((x, by + 92, x, y - r - 4), fill=acc + (255,), width=5)
            if a < 1: lay.putalpha(lay.getchannel("A").point(lambda v: int(v * a)))
            img.alpha_composite(lay)
    ar = b.get("arrow")
    if ar:
        a = ease((t - ar.get("t", 0.2)) / 0.6)
        if a > 0:
            x0, y0 = ar["from"][0] * W, ar["from"][1] * H; x1, y1 = ar["to"][0] * W, ar["to"][1] * H
            xe, ye = x0 + (x1 - x0) * a, y0 + (y1 - y0) * a
            for wdt, col in ((26, (0, 0, 0, 200)), (14, acc + (255,))):
                d.line((x0, y0, xe, ye), fill=col, width=wdt)
            ang = math.atan2(ye - y0, xe - x0); L = 56
            pts = [(xe + 10 * math.cos(ang), ye + 10 * math.sin(ang)),
                   (xe - L * math.cos(ang - 0.5), ye - L * math.sin(ang - 0.5)),
                   (xe - L * math.cos(ang + 0.5), ye - L * math.sin(ang + 0.5))]
            d.polygon(pts, fill=acc + (255,), outline=(0, 0, 0, 255))

class Video:
    def __init__(self, spec_path):
        self.spec = json.load(open(spec_path)); self.dir = os.path.dirname(os.path.abspath(spec_path))
        self.beats = self.spec["beats"]; self.acc = tuple(self.spec.get("accent", [255, 196, 46]))
        self.build = os.path.join(self.dir, "build"); os.makedirs(self.build, exist_ok=True)

    def voice(self):
        import soundfile as sf, difflib
        from faster_whisper import WhisperModel
        from scipy.signal import resample_poly
        text = " ".join(b["say"].strip() for b in self.beats)
        a, sr = synth(text, self.spec.get("engine", "chatterbox"), self.spec.get("voice", VOICE))
        nz = np.where(np.abs(a) > 0.01)[0]; a = a[max(0, nz[0] - 2400): nz[-1] + 4800]
        self.sr, self.narr = sr, a; sf.write(os.path.join(self.build, "narration.wav"), a, sr)
        m = WhisperModel("base.en", device="cpu", compute_type="int8")
        segs, _ = m.transcribe(resample_poly(a, 16000, sr).astype(np.float32), word_timestamps=True, language="en")
        ww = [w for sg in segs for w in sg.words]
        norm = lambda x: re.sub(r"[^a-z0-9]", "", x.lower())
        S = []  # (word, beat)
        for i, b in enumerate(self.beats):
            S += [(w, i) for w in b["say"].split()]
        sm = difflib.SequenceMatcher(None, [norm(w) for w, _ in S], [norm(w.word) for w in ww], autojunk=False)
        st = [None] * len(S); en = [None] * len(S)
        for blk in sm.get_matching_blocks():
            for j in range(blk.size):
                st[blk.a + j] = ww[blk.b + j].start; en[blk.a + j] = ww[blk.b + j].end
        L = len(a) / sr
        known = [j for j in range(len(S)) if st[j] is not None]
        for j in range(len(S)):  # interpolate gaps
            if st[j] is None:
                p = max([q for q in known if q < j], default=None); n_ = min([q for q in known if q > j], default=None)
                t0 = en[p] if p is not None else 0.0; t1 = st[n_] if n_ is not None else L
                lo = p if p is not None else -1; hi = n_ if n_ is not None else len(S)
                frac0 = (j - lo - 1) / (hi - lo - 1); frac1 = (j - lo) / (hi - lo - 1)
                st[j] = t0 + (t1 - t0) * frac0; en[j] = t0 + (t1 - t0) * frac1
        starts = []
        for i in range(len(self.beats)):
            j = next(q for q in range(len(S)) if S[q][1] == i)
            starts.append(0.0 if i == 0 else max(0.0, st[j] - 0.06))
        ends = starts[1:] + [L]
        ends[-1] = max(L + TAIL, MIN_LEN)
        self.starts = starts; self.durs = [e - s_ for s_, e in zip(starts, ends)]
        self.words = []
        for i, b in enumerate(self.beats):
            idx = [q for q in range(len(S)) if S[q][1] == i]
            show = b.get("show", b["say"]).split()
            if len(show) == len(idx):
                tm = [(st[q] - starts[i], en[q] - starts[i]) for q in idx]
            else:
                s0, s1 = st[idx[0]] - starts[i], en[idx[-1]] - starts[i]
                Ls = [len(x) + 2 for x in show]; tot = sum(Ls); acc = 0; tm = []
                for l in Ls: tm.append((s0 + (s1 - s0) * acc / tot, s0 + (s1 - s0) * (acc + l) / tot)); acc += l
            self.words.append([(show[j], tm[j][0], tm[j][1]) for j in range(len(show))])
        json.dump({"durs": self.durs, "words": self.words}, open(os.path.join(self.build, "timing.json"), "w"))

    def frame(self, i, t, can, groups):
        b = self.beats[i]; D = self.durs[i]
        return self.overlay(i, t, camera(can, t, D, b.get("move", "in")), groups)

    def overlay(self, i, t, base, groups):
        b = self.beats[i]
        img = base.convert("RGBA")
        d = ImageDraw.Draw(img)
        draw_pointers(img, b, t, self.acc)
        # title (beat 0) – fully visible from frame 1
        if i == 0 and self.spec.get("title"):
            ti = self.spec["title"]
            outlined(d, (W / 2, 300), ti["top"].upper(), F(INTER, 44), (255, 255, 255, 255), stroke=6)
            outlined(d, (W / 2, 420), ti["big"].upper(), fit(ti["big"].upper(), ANTON, 150, 980), self.acc + (255,), stroke=10)
        # stat overlay
        st = b.get("stat")
        if st:
            a = ease((t - 0.05) / 0.25); s = 1.25 - 0.25 * a
            f = fit(st["big"], ANTON, int(190 * s), 1000)
            lay = Image.new("RGBA", img.size, (0, 0, 0, 0)); ld = ImageDraw.Draw(lay)
            outlined(ld, (W / 2, 380), st["big"], f, self.acc + (255,), stroke=11)
            if st.get("sub"): outlined(ld, (W / 2, 535), st["sub"].upper(), F(INTER, 64), (255, 255, 255, 255), stroke=7)
            if a < 1: lay.putalpha(lay.getchannel("A").point(lambda v: int(v * a)))
            img.alpha_composite(lay)
        # word-by-word captions
        cur = None
        for g in groups:
            if g[0][1] - 0.05 <= t: cur = g
        if cur and t <= cur[-1][2] + 0.6 or (cur and cur is groups[-1]):
            words = [w[0].upper() for w in cur]
            f = F(ANTON, 118)
            line = " ".join(words)
            if d.textlength(line, font=f) > 960: f = fit(line, ANTON, 118, 960)
            pop = ease((t - cur[0][1]) / 0.12); sc = 0.88 + 0.12 * pop
            f = F(f.path, max(40, int(f.size * sc)))
            sp = d.textlength(" ", font=f); total = d.textlength(line, font=f)
            x = W / 2 - total / 2; y = 1400
            act = max([j for j, w in enumerate(cur) if w[1] - 0.03 <= t] or [0])
            for j, (wt, ws, we) in enumerate(cur):
                col = self.acc + (255,) if j == act else (255, 255, 255, 255)
                wtu = wt.upper()
                outlined(d, (x, y), wtu, f, col, stroke=10, anchor="lm")
                x += d.textlength(wtu, font=f) + sp
        return img.convert("RGB")

    def render_beat(self, i):
        b = self.beats[i]
        shots = b.get("shots") or [b]
        D = self.durs[i]; n = int(round(D * FPS))
        ws = [float(sh.get("w", 1)) for sh in shots]; tot = sum(ws)
        bounds = []; acc = 0
        for w_ in ws: a0 = int(round(acc / tot * n)); acc += w_; bounds.append((a0, int(round(acc / tot * n))))
        groups = caption_groups([(w, s + 0.0, e) for (w, s, e) in self.words[i]])
        tmp = os.path.join(self.build, f"b{i:02d}.tmp.mp4")
        p = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}",
                              "-r", str(FPS), "-i", "-", "-vf", "noise=alls=2:allf=t", "-c:v", "libx264", "-crf", "19",
                              "-preset", "veryfast", "-pix_fmt", "yuv420p", tmp], stdin=subprocess.PIPE)
        compact = bool(b.get("stat")) or (i == 0 and bool(self.spec.get("title")))
        for sh, (k0, k1) in zip(shots, bounds):
            nk = k1 - k0
            if nk <= 0: continue
            sd = nk / FPS
            if sh.get("clip"):
                for k, base in enumerate(clip_frames(os.path.join(self.dir, sh["clip"]), nk, sh.get("clip_start", 0),
                                                     sh.get("speed", 1.0), sh.get("mode", "card"), sh.get("focus", [0.5, 0.5]), sh.get("archival", False))):
                    p.stdin.write(self.overlay(i, (k0 + k) / FPS, base, groups).tobytes())
            else:
                path = os.path.join(self.dir, sh["img"]); mode = sh.get("mode", "full"); mv = sh.get("move", "in")
                can = build_canvas(path, mode, sh.get("archival", False), sh.get("focus", [0.5, 0.5]), compact)
                par = Parallax(can, path, mode, sh.get("focus", [0.5, 0.5])) if mv == "parallax" else None
                for k in range(nk):
                    tl = k / FPS
                    base = par.frame(tl, sd) if par else camera(can, tl, sd, mv)
                    p.stdin.write(self.overlay(i, (k0 + k) / FPS, base, groups).tobytes())
        p.stdin.close()
        if p.wait() == 0: os.replace(tmp, tmp.replace(".tmp", ""))

    def audio(self, path):
        import soundfile as sf
        sr = self.sr; D = sum(self.durs); n = int(D * sr) + sr; t = np.arange(n) / sr
        rng = np.random.default_rng(7)
        # music: minor-key pulse + low drone
        bpm = 100; beat = 60 / bpm
        mus = 0.10 * np.sin(2 * np.pi * 55 * t) * (0.7 + 0.3 * np.sin(2 * np.pi * t / 8))
        notes = [220.0, 261.6, 329.6, 293.7, 220.0, 196.0, 261.6, 246.9]
        for k in range(int(D / (beat / 2)) + 2):
            s = int(k * beat / 2 * sr); f = notes[(k // 2) % len(notes)] * (2 if k % 4 == 3 else 1)
            L = int(0.35 * sr); e = min(L, n - s)
            if e <= 0: break
            tt = np.arange(e) / sr
            mus[s:s + e] += 0.06 * np.sin(2 * np.pi * f * tt) * np.exp(-tt * 9)
            if k % 2 == 0:  # soft kick
                mus[s:s + e] += 0.12 * np.sin(2 * np.pi * (50 + 60 * np.exp(-tt * 30)) * tt) * np.exp(-tt * 14)
        mix = mus * 0.9
        import soundfile as sf
        nar, _ = sf.read(os.path.join(self.build, "narration.wav"))
        m_ = min(len(nar), n); mix[:m_] += 0.9 * nar[:m_] / np.max(np.abs(nar))
        mix = mix[:int(D * sr)]
        fo = int(0.8 * sr); mix[-fo:] *= np.linspace(1, 0, fo)
        mix /= max(1, np.max(np.abs(mix)) / 0.95)
        sf.write(path, mix, sr)

def _rb(args):
    v = Video(args[0]); tj = json.load(open(os.path.join(v.build, "timing.json")))
    v.durs, v.words = tj["durs"], tj["words"]; v.render_beat(args[1]); return args[1]

def build(spec_path, stills=False):
    v = Video(spec_path); v.voice()
    print("durs", [round(x, 2) for x in v.durs], "total", round(sum(v.durs), 2))
    if stills:
        for i in range(len(v.beats)):
            b = v.beats[i]; g = caption_groups(v.words[i])
            for j, sh in enumerate(b.get("shots") or [b]):
                t = v.durs[i] * (0.5 if i else 0.0) if not b.get("shots") else v.durs[i] * (j + 0.5) / len(b["shots"])
                if sh.get("clip"):
                    base = next(clip_frames(os.path.join(v.dir, sh["clip"]), 1, sh.get("clip_start", 0) + 1.0, 1.0, sh.get("mode", "card"), sh.get("focus", [0.5, 0.5]), sh.get("archival", False)))
                else:
                    can = build_canvas(os.path.join(v.dir, sh["img"]), sh.get("mode", "full"), sh.get("archival", False), sh.get("focus", [0.5, 0.5]), bool(b.get("stat")) or (i == 0 and bool(v.spec.get("title"))))
                    base = camera(can, 0.5, 1.0, "none")
                v.overlay(i, t, base, g).save(os.path.join(v.build, f"still{i:02d}{chr(97 + j) if b.get('shots') else ''}.jpg"), quality=82)
        return
    from multiprocessing import Pool
    with Pool(os.cpu_count() or 2) as pool: pool.map(_rb, [(spec_path, i) for i in range(len(v.beats))])
    assemble(v)

def rebeat(spec_path, idx):
    """Re-render only some beats (after editing their img/mode/focus/move/stat), reusing the existing voice."""
    import soundfile as sf
    v = Video(spec_path); tj = json.load(open(os.path.join(v.build, "timing.json")))
    v.durs, v.words = tj["durs"], tj["words"]
    _, v.sr = sf.read(os.path.join(v.build, "narration.wav"))
    for i in idx: _rb((spec_path, i))
    assemble(v)

def assemble(v):
    lst = os.path.join(v.build, "list.txt")
    open(lst, "w").write("".join(f"file 'b{i:02d}.mp4'\n" for i in range(len(v.beats))))
    wav = os.path.join(v.build, "audio.wav"); v.audio(wav)
    final = os.path.join(v.dir, v.spec["slug"] + ".mp4")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", os.path.join(v.build, "joined.mp4")], check=True)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", os.path.join(v.build, "joined.mp4"), "-i", wav, "-map", "0:v", "-map", "1:a",
                    "-c:v", "libx264", "-crf", "23", "-preset", "veryfast", "-maxrate", "5M", "-bufsize", "10M", "-pix_fmt", "yuv420p", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-c:a", "aac", "-b:a", "192k", "-ar", "44100",
                    "-shortest", "-movflags", "+faststart", final], check=True)
    print("wrote", final)

if __name__ == "__main__":
    if "--rebeat" in sys.argv:  # python3 engine.py spec.json --rebeat 3,7
        rebeat(sys.argv[1], [int(x) for x in sys.argv[sys.argv.index("--rebeat") + 1].split(",")])
    else:
        build(sys.argv[1], stills="--stills" in sys.argv)
