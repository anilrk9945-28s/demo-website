import re

path = r"public/landing-pages/bestsellers-book-showcase.html"

with open(path, "r", encoding="utf-8") as f:
    content = f.read()

# Replace brand and hero-word
content = content.replace(
    '<a class="brand" href="#" aria-label="Field Manuals home">Field Manuals</a>',
    '<a class="brand" href="#" aria-label="Smaran Family Memory Vault">Smaran · Family Vault</a>'
)

content = content.replace(
    '<button class="ticket-button" type="button" data-toast="The collection is complete.">The Collection</button>',
    '<button class="ticket-button" type="button" data-toast="Dose Confirmed · Family Video Reward Unlocked">Memory Album</button>'
)

content = content.replace(
    '<h1 class="hero-word" aria-hidden="true">Agents</h1>',
    '<h1 class="hero-word" aria-hidden="true">Memories</h1>'
)

# Replace book cover texts
content = content.replace(
    '<span class="cover-kicker">Field Manual · I</span>',
    '<span class="cover-kicker">Memory Vault · I</span>'
)
content = content.replace(
    '<span class="cover-title">Codex</span>\n              <span class="cover-subtitle">The Agentic Engineer</span>',
    '<span class="cover-title">Morning Chai</span>\n              <span class="cover-subtitle">Maa & Priya (Hindi)</span>'
)
content = content.replace(
    '<span class="cover-footer">Explore · Plan · Execute</span>',
    '<span class="cover-footer">Voice · Love · Adherence</span>'
)

content = content.replace(
    '<span class="cover-kicker">Field Manual · II</span>',
    '<span class="cover-kicker">Memory Vault · II</span>'
)
content = content.replace(
    '<span class="cover-title">Claude<br>Code</span>\n              <span class="cover-subtitle">The Quiet Terminal</span>',
    '<span class="cover-title">Grandkids<br>Mysore</span>\n              <span class="cover-subtitle">Appaji & Ramesh (Kannada)</span>'
)
content = content.replace(
    '<span class="cover-footer">Context · Craft · Care</span>',
    '<span class="cover-footer">Family · Audio · Video Reward</span>'
)

content = content.replace(
    '<span class="cover-kicker">Field Manual · III</span>',
    '<span class="cover-kicker">Memory Vault · III</span>'
)
content = content.replace(
    '<span class="cover-title">Cursor</span>\n              <span class="cover-subtitle">The Fluid Editor</span>',
    '<span class="cover-title">Diwali<br>Stories</span>\n              <span class="cover-subtitle">Heritage Songs (Tamil)</span>'
)
content = content.replace(
    '<span class="cover-footer">Intent · Shape · Ship</span>',
    '<span class="cover-footer">Peace of Mind · 30m Alerts</span>'
)

# Replace Detail contents in data script
content = content.replace(
    'title: "Codex",\n          year: "2026",\n          description:\n            "Codex grounds code generation in the shape of modern repositories.',
    'title: "Morning Chai & Verandah Stories",\n          year: "2026",\n          description:\n            "Personal voice reminder recorded by daughter Priya: \'Maa, take your morning tablet after tea. Little Kabir misses your storytelling!\' Unlocks family memories on dose confirmation.'
)

content = content.replace(
    'title: "Claude Code",\n          year: "2026",\n          description:\n            "Claude Code brings deliberate reasoning into the terminal.',
    'title: "Grandkids in Mysore Garden",\n          year: "2026",\n          description:\n            "Recorded in son Ramesh\'s voice in Kannada: \'Appaji, take your blood pressure medicine now. We love you!\' Plays an emotional AI video when confirmed.'
)

content = content.replace(
    'title: "Cursor",\n          year: "2026",\n          description:\n            "Cursor places AI inside the editor itself',
    'title: "Diwali Family Reunion",\n          year: "2026",\n          description:\n            "AI-generated video compiled from 15 family photos with heritage music. Escalation alerts notify family if dose remains unconfirmed after 30 minutes.'
)

with open(path, "w", encoding="utf-8") as f:
    f.write(content)

print("Updated showcase HTML successfully!")
