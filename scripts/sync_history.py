"""Haelt history.json (Zeitstrahl der Startseite) aktuell.

Fuer jede Quelle in history.json["sources"] wird geprueft, ob es eine Version gibt, die noch nicht im Verlauf steht:
- "manifest": Version in der manifest.json des Standard-Branches (Browser-Extensions)
- "releases": veroeffentlichte GitHub-Releases (PC-Anwendungen, Mods)

Private Repos kann der Workflow nicht lesen; sie werden uebersprungen. Extensions melden sich zusaetzlich selbst
(scripts/update_portfolio_site.py), alles andere wird von Hand in history.json eingetragen.

Zu jeder neu erfassten Version werden Neuerungen in releases.json ergaenzt: aus den Aufzaehlungen der
Release-Beschreibung bzw. aus den Commit-Titeln "feat:", "fix:" und "perf:". Handgeschriebene Eintraege bleiben
unveraendert und koennen die automatischen jederzeit ersetzen.
"""
import base64
import json
import os
import re
import urllib.error
import urllib.request

HISTORY_PATH = "history.json"
NOTES_PATH = "releases.json"
COMMIT_KINDS = {"feat": "new", "fix": "fixed", "perf": "improved"}
COMMIT_SUBJECT = re.compile(r"^(feat|fix|perf)(?:\([^)]*\))?!?:\s*(.+?)(?:\s*\(#\d+\))?$")
BULLET = re.compile(r"^[-*]\s+(.+)$")
# Nur Aufzaehlungen unter solchen Ueberschriften gelten als Neuerungen (nicht Hinweise, Installation usw.)
CHANGE_HEADING = re.compile(r"\bnew\b|added|chang|fix|improv|highlight|feature", re.IGNORECASE)


def load_history(path=HISTORY_PATH):
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)


def save_history(history, path=HISTORY_PATH):
    """Eine Zeile je Quelle und Ereignis, damit Aenderungen im Diff lesbar bleiben."""
    def line(value):
        return json.dumps(value, ensure_ascii=False)

    sources = ",\n".join(f"    {line(k)}: {line(v)}" for k, v in history.get("sources", {}).items())
    events = ",\n".join(f"    {line(e)}" for e in history["events"])
    with open(path, "w", encoding="utf-8", newline="\n") as f:
        f.write(f'{{\n  "_hinweis": {line(history.get("_hinweis", ""))},\n'
                f'  "sources": {{\n{sources}\n  }},\n  "events": [\n{events}\n  ]\n}}\n')


def record(history, project, version, date):
    """Traegt eine Version ein, falls sie fuer das Projekt noch fehlt. Gibt True zurueck, wenn sie neu war."""
    mine = [e for e in history["events"] if e["project"] == project]
    if any(e.get("version") == version for e in mine):
        return False
    history["events"].append({"project": project, "date": date, "version": version,
                              "kind": "update" if mine else "first"})
    history["events"].sort(key=lambda e: e["date"])  # stabil: Reihenfolge innerhalb eines Tages bleibt
    print(f"NEU: {project} {version} ({date})")
    return True


def github(path):
    headers = {"Accept": "application/vnd.github+json", "User-Agent": "portfolio-history-sync"}
    token = os.environ.get("GITHUB_TOKEN")
    if token:
        headers["Authorization"] = f"Bearer {token}"
    with urllib.request.urlopen(urllib.request.Request(f"https://api.github.com/{path}", headers=headers), timeout=30) as r:
        return json.load(r)


def versions_of(source):
    """Liefert [(version, datum)] einer Quelle, aelteste zuerst."""
    repo = source["repo"]
    if source["from"] == "releases":
        found = [(r["tag_name"].lstrip("v"), r["published_at"][:10])
                 for r in github(f"repos/{repo}/releases?per_page=100") if not r["draft"] and not r["prerelease"]]
        return sorted(found, key=lambda v: v[1])
    manifest = github(f"repos/{repo}/contents/manifest.json")
    version = json.loads(base64.b64decode(manifest["content"]).decode("utf-8-sig"))["version"]
    commit = github(f"repos/{repo}/commits?path=manifest.json&per_page=1")[0]
    return [(version, commit["commit"]["committer"]["date"][:10])]


def load_notes(path=NOTES_PATH):
    if not os.path.exists(path):
        return {"_hinweis": "", "notes": {}}
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)


def save_notes(releases, path=NOTES_PATH):
    """Eine Zeile je Neuerung."""
    def line(value):
        return json.dumps(value, ensure_ascii=False)

    projects = ",\n".join(
        f"    {line(pid)}: [\n" + ",\n".join(f"      {line(n)}" for n in entries) + "\n    ]"
        for pid, entries in releases["notes"].items())
    with open(path, "w", encoding="utf-8", newline="\n") as f:
        f.write(f'{{\n  "_hinweis": {line(releases.get("_hinweis", ""))},\n  "notes": {{\n{projects}\n  }}\n}}\n')


def plain(text):
    """Entfernt Markdown-Auszeichnung aus einer Zeile."""
    text = re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", text)
    return re.sub(r"[*_`]{1,2}", "", text).strip()


def release_changes(body):
    """[(art, titel)] aus den Aufzaehlungen einer Release-Beschreibung."""
    found, heading = [], ""
    for line in (body or "").splitlines():
        if line.startswith("#"):
            heading = line
            continue
        match = BULLET.match(line)
        if not match or not CHANGE_HEADING.search(heading):
            continue
        low = heading.lower()
        kind = "fixed" if "fix" in low else "new" if ("new" in low or "add" in low) else "improved"
        found.append((kind, plain(match.group(1))))
    return found


def commit_changes(subjects):
    """[(art, titel)] aus Commit-Titeln; alles ohne feat/fix/perf bleibt aussen vor."""
    found = []
    for subject in subjects:
        match = COMMIT_SUBJECT.match(subject.strip())
        if match:
            title = match.group(2).strip()
            found.append((COMMIT_KINDS[match.group(1)], title[:1].upper() + title[1:]))
    return found


def changes_of(history, project, version):
    source = history.get("sources", {}).get(project)
    if not source:
        return []
    repo = source["repo"]
    if source["from"] == "releases":
        for release in github(f"repos/{repo}/releases?per_page=100"):
            if release["tag_name"].lstrip("v") == version:
                return release_changes(release.get("body"))
        return []
    earlier = [e["date"] for e in history["events"] if e["project"] == project and e.get("version") != version]
    if not earlier:
        return []
    commits = github(f"repos/{repo}/commits?since={max(earlier)}T00:00:00Z&per_page=100")
    return commit_changes(c["commit"]["message"].split("\n")[0] for c in commits)


def add_notes(history, project, version, subjects=None):
    """Ergaenzt releases.json um die Neuerungen einer Version. Fehler halten den Verlauf nicht auf."""
    releases = load_notes()
    mine = releases["notes"].get(project, [])
    if any(n.get("v") == version for n in mine):
        return
    try:
        # subjects: Commit-Titel aus der Meldung einer Extension (geht auch bei privaten Repos)
        changes = commit_changes(subjects) if subjects is not None else changes_of(history, project, version)
    except (urllib.error.URLError, KeyError, IndexError, ValueError) as error:
        print(f"Keine Neuerungen fuer {project} {version}: {error}")
        return
    known = {n["title"].get("en", "").lower() for n in mine}
    added = [{"v": version, "type": kind, "title": {"en": title}}
             for kind, title in changes if title and title.lower() not in known]
    if added:
        releases["notes"][project] = mine + added[:8]
        save_notes(releases)


def sync(history):
    changed = False
    for project, source in history.get("sources", {}).items():
        try:
            for version, date in versions_of(source):
                if record(history, project, version, date):
                    add_notes(history, project, version)
                    changed = True
        except (urllib.error.URLError, KeyError, IndexError, ValueError) as error:
            print(f"Uebersprungen: {project} ({source['repo']}): {error}")
    return changed


def main():
    history = load_history()
    if sync(history):
        save_history(history)
    else:
        print("Verlauf ist aktuell.")


if __name__ == "__main__":
    main()
