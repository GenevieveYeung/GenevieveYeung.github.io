"""Draw the project flow charts and icons as HTML. Usage: python3 build.py OUT_DIR"""
import os, sys
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
C = ["#6d3fb8", "#3d66c4", "#3f9074", "#d19a3f", "#6d3fb8", "#3d66c4"]
B = ["#cdbdea", "#bccdf0", "#b7d8cb", "#ecd4a6", "#cdbdea", "#bccdf0"]
CSS = """*{box-sizing:border-box;margin:0}body{width:1902px;height:660px;background:#fff;font-family:'Manrope','Helvetica Neue',Arial,sans-serif;color:#17233b;overflow:hidden}
.row{display:flex;align-items:stretch;gap:44px;padding:14px 18px;height:660px}
.p{position:relative;flex:1 1 0;min-width:0;border:2px solid;border-radius:16px;padding:20px 18px 16px;display:flex;flex-direction:column;background:linear-gradient(180deg,#fff,#fbfcff)}
.h{display:flex;gap:13px;align-items:center;height:92px}.n{flex:none;width:54px;height:54px;border-radius:50%;color:#fff;font-weight:700;font-size:25px;display:grid;place-items:center}
.h b{display:block;font-size:26px;line-height:1.14;letter-spacing:-.02em}
.box{flex:1;margin-top:10px;border:1.5px solid #dfe5ef;border-radius:12px;background:#fff;padding:14px;display:flex;flex-direction:column;gap:10px;justify-content:space-evenly;font-size:21px;line-height:1.3}
.f{height:88px;display:grid;place-items:center;text-align:center;font-size:21px;line-height:1.32;color:#27354f;white-space:nowrap}
.a{position:absolute;right:-41px;top:48%;width:36px;height:24px}.k{border-radius:9px;background:#f3f6fb;padding:11px 13px}.t{font-weight:700;font-size:21px}
.s{color:#5a6a82;font-size:19px}.c{text-align:center}.btn{border-radius:9px;color:#fff;font-weight:700;text-align:center;padding:13px 8px;font-size:21px}
.g{color:#27805f}.r{color:#b3372f}.bub{border-radius:12px;padding:12px 14px;background:#dfe9fb}.ln{display:flex;justify-content:space-between;gap:8px}
"""
def page(panels):
    h = ""
    for i, (t, body, foot) in enumerate(panels):
        arrow = "" if i == len(panels)-1 else f'<svg class="a" viewBox="0 0 36 24"><path d="M2 12h26M20 3l11 9-11 9" fill="none" stroke="{C[i]}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
        h += f'<div class="p" style="border-color:{B[i]}"><div class="h"><div class="n" style="background:{C[i]}">{i+1:02d}</div><b>{t}</b></div><div class="box">{body}</div><div class="f"><div>{foot}</div></div>{arrow}</div>'
    return f'<!doctype html><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Manrope:wght@500;700&display=swap" rel="stylesheet"><style>{CSS}</style><div class="row">{h}</div>'
k = lambda t, s="": f'<div class="k"><div class="t">{t}</div>' + (f'<div class="s">{s}</div>' if s else "") + '</div>'
btn = lambda t, c: f'<div class="btn" style="background:{c}">{t}</div>'
ok = lambda t: f'<div class="ln"><span>{t}</span><b class="g">✓</b></div>'
no = lambda t: f'<div class="ln"><span>{t}</span><b class="r">✗</b></div>'
bars = '<svg viewBox="0 0 240 110"><path d="M8 102h224" stroke="#c8d2e1" stroke-width="2"/>' + "".join(f'<rect x="{20+i*44}" y="{102-v}" width="28" height="{v}" rx="3" fill="{c}"/>' for i,(v,c) in enumerate([(38,"#bccdf0"),(52,"#bccdf0"),(46,"#bccdf0"),(70,"#3d66c4"),(88,"#3d66c4")])) + '</svg>'
team = '<svg viewBox="0 0 240 150">' + "".join(f'<path d="M120 42L{x} 100" stroke="#b7d8cb" stroke-width="4"/>' for x in (40,120,200)) + "".join(f'<g transform="translate({x},{y})"><rect x="-25" y="-21" width="50" height="40" rx="11" fill="{c}"/><circle cx="-9" cy="-2" r="4.5" fill="#fff"/><circle cx="9" cy="-2" r="4.5" fill="#fff"/><path d="M0-21v-9" stroke="{c}" stroke-width="4"/></g>' for x,y,c in [(120,38,"#3d66c4"),(40,118,"#3f9074"),(120,118,"#3f9074"),(200,118,"#3f9074")]) + '</svg>'
hist = "".join(f'<div style="height:15px;width:{w}%;border-radius:6px;background:{c}"></div>' for w,c in [(90,"#e3e9f3"),(70,"#e3e9f3"),(84,"#e9c27c"),(60,"#e3e9f3"),(78,"#e9c27c"),(88,"#e3e9f3")])
F = {
"financial-research-to-report": [
 ("Ask a question", '<div class="bub">How risky is this country, company or industry?</div>'+k("Scope","What to answer")+k("Reader","Who needs it"), "Start from one<br>clear question"),
 ("Collect evidence", k("Public data","Eurostat · IMF")+k("Web facts","With source text")+k("Your files","Tables and notes"), "Every value keeps<br>its source"),
 ("Plan the slides", k("1 · Main message")+k("2 · Proof")+k("3 · Meaning")+'<div class="s c">One job per slide</div>', "Turn evidence into<br>a short story"),
 ("Design and edit", bars+'<div class="t c">Charts · maps · text</div><div class="s c">Preview, change, undo</div>', "AI drafts,<br>a person decides"),
 ("Check the numbers", ok("Text matches data")+ok("Charts match data")+ok("Layout fits")+no("Number not found")+btn("Final export stopped","#b3372f"), "Any mismatch blocks<br>the final export"),
 ("Export the deck", '<svg viewBox="0 0 240 150"><rect x="22" y="14" width="196" height="118" rx="9" fill="#f3f6fb" stroke="#bccdf0" stroke-width="3"/><rect x="40" y="32" width="104" height="13" rx="5" fill="#3d66c4"/><rect x="40" y="60" width="68" height="54" rx="5" fill="#d5e1f8"/><path d="M124 106l22-24 18 12 30-34" fill="none" stroke="#3f9074" stroke-width="5"/></svg><div class="t c">Editable PPTX</div><div class="s c">3–5 slides</div>', "A short deck that<br>can still be edited"),
],
"mas-executive-briefings": [
 ("Watch the news", k("Official sources")+k("Company updates")+k("Media reports")+'<div class="s c">US + China</div>', "Follow AI and chip<br>news from two sides"),
 ("Plan the work", btn("Chief editor","#6d3fb8")+'<div class="s c">gives tasks to</div>'+btn("US lead","#3d66c4")+btn("China lead","#3d66c4"), "One editor guides<br>two country teams"),
 ("Research", team+'<div class="t c">Topic scouts</div><div class="s c">Save source and quote</div>', "Scouts collect facts<br>with evidence"),
 ("Fill the gaps", ok("Covered topic")+no("Missing topic")+'<div class="s">↺ Search again</div>'+k("Ask the other side"), "Rules find what<br>is still missing"),
 ("Check and review", k("Fact checkers","Test key claims")+k("Reviewer","Reads the draft")+'<div class="s">↺ Send errors back</div>', "Problems return to<br>the right agent"),
 ("Deliver the briefing", '<svg viewBox="0 0 240 150"><rect x="55" y="6" width="130" height="138" rx="9" fill="#f3f6fb" stroke="#bccdf0" stroke-width="3"/><rect x="72" y="24" width="84" height="12" rx="5" fill="#3d66c4"/><path d="M72 54h96M72 72h80M72 90h96M72 108h60" stroke="#c8d2e1" stroke-width="7" stroke-linecap="round"/></svg>'+btn("Human sign-off","#3f9074"), "A person makes<br>the final decision"),
],
"evolutionary-agent-lab": [
 ("Give a goal", '<div class="bub">Build this tool, check it and hand it over.</div>'+k("Human owner","Sets the rules")+k("Agent team","Does the work"), "One task from<br>a real person"),
 ("Split the work", team+'<div class="t c">Lead + specialists</div><div class="s c">Private and group chat</div>', "A lead hands out<br>smaller tasks"),
 ("Work safely", k("Private folder","One for each agent")+k("Docker sandbox","Runs code in isolation")+k("Limits","Calls and permissions"), "Agents use tools<br>inside firm limits"),
 ("Ask a human", '<div class="bub">May I push this exact version?</div>'+btn("Approve","#3f9074")+btn("Reject","#6b7686"), "Critical actions need<br>a person’s approval"),
 ("Check the result", ok("Exact file version")+ok("Independent tests")+ok("Handoff recorded")+no("Failed check")+'<div class="s">↺ Send back to repair</div>', "The agent cannot<br>mark its own work"),
 ("Learn and measure", k("Private memory","Lessons for later tasks")+k("Dashboard","Results, time and calls")+bars, "Compare one agent<br>with a team"),
],
"arin5203-agent-intervention": [
 ("Long history", hist+'<div class="s">Gold lines are facts the agent must keep</div>', "The agent sees many<br>messages and rules"),
 ("Compress memory", k("Keep","Permission, limit and hold")+k("Drop","Small talk and repeats")+'<div class="t c">384-token budget</div>', "Keep the proof,<br>not only a summary"),
 ("Check the proof", ok("Who is allowed?")+ok("Exact action?")+ok("Still valid?")+no("No active hold?")+'<div class="s">A failed check stops the action</div>', "Fixed rules check<br>evidence first"),
 ("Choose a route", btn("Execute","#3f9074")+btn("Confirm","#d19a3f")+btn("Handoff","#6d3fb8"), "Act, ask, or pass it<br>to a person"),
 ("Confirm with a human", '<div class="bub">Approve this exact change?</div>'+ok("Right person")+ok("Same action")+ok("Before deadline"), "A plain “yes”<br>is not enough"),
 ("Re-check, then act", k("Read again","At the last moment")+ok("Nothing changed")+btn("Run once","#3d66c4"), "Stale proof cannot<br>trigger an action"),
]}
for s, p in F.items(): open(f"{out}/{s}.html", "w").write(page(p))
I = {
"project-research-report":'<path d="M30 20h42l20 20v68H30z"/><path d="M72 20v20h20"/><path class="b" d="M44 92V76M58 92V64M72 92V70"/><path d="M44 50h18"/><circle class="b" cx="91" cy="89" r="15"/><path class="b" d="M102 100l12 12M84 89l5 5 9-10"/>',
"project-briefings":'<rect x="18" y="20" width="66" height="88" rx="8"/><path d="M32 38h38M32 54h38M32 70h24"/><circle class="b" cx="88" cy="86" r="24"/><path class="b" d="M64 86h48M88 62c-15 16-15 32 0 48M88 62c15 16 15 32 0 48"/>',
"project-agent-lab":'<rect x="46" y="16" width="36" height="28" rx="8"/><path d="M64 16V8M56 30h1M71 30h1"/><path class="b" d="M64 44v18M28 78V62h72v16M64 62v16"/><rect x="12" y="78" width="32" height="26" rx="7"/><rect x="48" y="78" width="32" height="26" rx="7"/><rect x="84" y="78" width="32" height="26" rx="7"/><path class="b" d="M21 91l5 5 9-10M57 91l5 5 9-10M93 91l5 5 9-10"/>',
"project-agent-safety":'<path d="M64 12l42 15v32c0 27-18 44-42 55C40 103 22 86 22 59V27z"/><rect class="b" x="46" y="46" width="36" height="28" rx="8"/><path class="b" d="M64 46v-9M56 60h1M71 60h1"/><path d="M50 88l9 8 19-18"/>'}
for s, g in I.items(): open(f"{out}/{s}.html","w").write(f'<style>*{{margin:0}}svg{{display:block}}</style><svg width="128" height="128" viewBox="0 0 128 128" fill="none" stroke="#12284f" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"><style>.b{{stroke:#2563eb}}</style><g transform="translate(16 16) scale(.75)">{g}</g></svg>')
