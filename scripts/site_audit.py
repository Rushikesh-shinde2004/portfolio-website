#!/usr/bin/env python3
"""Build-time content audit for the portfolio.

Reads src/data/site.ts (the single source of truth for the site), checks it
for missing or broken content, prints a short report, and writes the counts
shown on the home page to src/data/metrics.json.

Run by `bun run build` before Vite, or by hand:

    python3 scripts/site_audit.py          # audit and refresh metrics.json
    python3 scripts/site_audit.py --check  # audit only; fail if metrics.json is stale

Uses only the Python standard library, so it runs anywhere Python 3 runs.
"""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE_FILE = ROOT / "src" / "data" / "site.ts"
METRICS_FILE = ROOT / "src" / "data" / "metrics.json"
PUBLIC_DIR = ROOT / "public"

errors: list[str] = []
checks_run = 0


def check(condition: bool, message: str) -> bool:
    """Record one audit check. A failed check is collected, not raised."""
    global checks_run
    checks_run += 1
    if not condition:
        errors.append(message)
    return condition


def block_after(source: str, marker: str) -> str:
    """Return the text from `marker` up to the next closing `]` at column 0."""
    start = source.find(marker)
    if start == -1:
        return ""
    end = source.find("\n]", start)
    return source[start : end if end != -1 else len(source)]


def strings_in(text: str) -> list[str]:
    """Extract single-quoted string literals from a snippet of TypeScript."""
    return re.findall(r"'((?:[^'\\]|\\.)*)'", text)


def field(text: str, name: str) -> str:
    match = re.search(rf"\b{name}:\s*'([^']*)'", text)
    return match.group(1) if match else ""


def array_field(text: str, name: str) -> str:
    match = re.search(rf"\n    {name}: \[(.*?)\n    \],", text, re.S)
    return match.group(1) if match else ""


def parse_projects(source: str) -> list[dict]:
    block = block_after(source, "export const projects: Project[] = [")
    projects = []
    for match in re.finditer(r"\n  \{\n(.*?)\n  \},", block, re.S):
        body = match.group(1)
        stack_block = re.search(r"\n    stack: \[(.*?)\],\n", body, re.S)
        decisions = array_field(body, "decisions")
        projects.append(
            {
                "slug": field(body, "slug"),
                "index": field(body, "index"),
                "title": field(body, "title"),
                "kind": field(body, "kind"),
                "year": field(body, "year"),
                "thumb": field(body, "thumb"),
                "summary": field(body, "summary"),
                "learned": field(body, "learned"),
                "stack": strings_in(stack_block.group(1)) if stack_block else [],
                "highlights": strings_in(array_field(body, "highlights")),
                "body": strings_in(array_field(body, "body")),
                "decisions": decisions.count("{ title:"),
            }
        )
    return projects


def parse_skills(source: str) -> list[dict]:
    block = block_after(source, "export const skills: Skill[] = [")
    pattern = r"\{\s*name: '([^']+)',\s*category: '([^']+)',\s*note: '([^']+)',\s*where: '([^']+)'\s*\}"
    return [
        {"name": n, "category": c, "note": note, "where": where}
        for n, c, note, where in re.findall(pattern, block)
    ]


def main() -> int:
    source = SITE_FILE.read_text(encoding="utf-8")

    projects = parse_projects(source)
    skills = parse_skills(source)
    cert_block = block_after(source, "export const certifications = [")
    certifications = cert_block.count("{ title:")
    education_block = block_after(source, "export const education = [")
    education = len(re.findall(r"\n  \{\n\s+period:", education_block))

    email = field(source, "email")
    resume = field(source, "resume")
    socials_block = re.search(r"socials: \[(.*?)\n  \],", source, re.S)
    socials = strings_in(socials_block.group(1)) if socials_block else []
    social_hrefs = [s for s in socials if s.startswith("http")]

    # -- projects ---------------------------------------------------------
    check(len(projects) >= 1, "no projects found in src/data/site.ts")
    slugs = [p["slug"] for p in projects]
    check(len(slugs) == len(set(slugs)), f"duplicate project slugs: {slugs}")
    for project in projects:
        name = project["title"] or project["slug"] or "(unnamed project)"
        for key in ("slug", "index", "title", "kind", "year", "summary", "thumb", "learned"):
            check(bool(project[key]), f"project '{name}' is missing '{key}'")
        check(bool(re.fullmatch(r"[a-z0-9-]+", project["slug"])), f"project '{name}' slug is not url-safe")
        check(len(project["stack"]) >= 2, f"project '{name}' lists fewer than 2 technologies")
        check(len(project["highlights"]) >= 3, f"project '{name}' has fewer than 3 highlights")
        check(len(project["body"]) >= 2, f"project '{name}' has fewer than 2 body paragraphs")
        check(project["decisions"] >= 2, f"project '{name}' has fewer than 2 design decisions")
        thumb = project["thumb"]
        if thumb.startswith("/"):
            check((PUBLIC_DIR / thumb.lstrip("/")).is_file(), f"project '{name}' thumbnail '{thumb}' is missing from public/")
        else:
            check(False, f"project '{name}' thumbnail '{thumb}' is not a site-relative path")

    # -- skills, certifications, education --------------------------------
    skill_names = [s["name"] for s in skills]
    check(len(skills) >= 8, f"only {len(skills)} skills found; expected at least 8")
    check(len(skill_names) == len(set(skill_names)), f"duplicate skill names: {skill_names}")
    for skill in skills:
        check(bool(skill["note"]), f"skill '{skill['name']}' has no note")
        check(skill["where"] in {"Daily", "Labs", "Coursework"}, f"skill '{skill['name']}' has an unknown 'where' value: {skill['where']}")
    check(certifications >= 1, "no certifications found")
    check(education >= 1, "no education entries found")

    # -- contact details and files ----------------------------------------
    check(bool(re.fullmatch(r"[^@\s]+@[^@\s]+\.[a-z]{2,}", email)), f"contact email looks invalid: '{email}'")
    check(len(social_hrefs) >= 2, f"expected at least 2 social links, found {len(social_hrefs)}")
    for href in social_hrefs:
        check(href.startswith("https://"), f"social link is not https: {href}")
    check(resume.startswith("/"), f"resume path is not site-relative: {resume}")
    check((PUBLIC_DIR / resume.lstrip("/")).is_file(), f"resume '{resume}' is missing from public/")

    # -- leftover placeholder text ----------------------------------------
    for word in ("TODO", "FIXME", "lorem ipsum", "example.com"):
        check(word.lower() not in source.lower(), f"placeholder text found in site.ts: '{word}'")

    # -- metrics the page displays ----------------------------------------
    technologies = sorted({tech for project in projects for tech in project["stack"]})
    decisions = sum(project["decisions"] for project in projects)

    metrics = {
        "generatedBy": "scripts/site_audit.py",
        "items": [
            {"label": "Projects", "value": len(projects)},
            {"label": "Technologies", "value": len(technologies)},
            {"label": "Design decisions", "value": decisions},
            {"label": "Certifications", "value": certifications},
        ],
    }
    serialized = json.dumps(metrics, indent=2) + "\n"

    # -- report -----------------------------------------------------------
    print("Python content audit - src/data/site.ts")
    print(f"  projects        {len(projects)}  ({', '.join(slugs)})")
    print(f"  technologies    {len(technologies)}")
    print(f"  highlights      {sum(len(p['highlights']) for p in projects)}")
    print(f"  decisions       {decisions}")
    print(f"  skills          {len(skills)}")
    print(f"  certifications  {certifications}")
    print(f"  education       {education}")

    if errors:
        print(f"\nFAILED: {len(errors)} of {checks_run} checks")
        for message in errors:
            print(f"  - {message}")
        return 1
    print(f"\nOK: {checks_run} checks passed")

    if "--check" in sys.argv[1:]:
        current = METRICS_FILE.read_text(encoding="utf-8") if METRICS_FILE.is_file() else ""
        if current != serialized:
            print(f"STALE: {METRICS_FILE.relative_to(ROOT)} does not match site.ts. Run: python3 scripts/site_audit.py")
            return 1
        print(f"OK: {METRICS_FILE.relative_to(ROOT)} is up to date")
        return 0

    METRICS_FILE.write_text(serialized, encoding="utf-8")
    print(f"Wrote {METRICS_FILE.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
