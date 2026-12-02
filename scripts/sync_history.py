"""Haelt history.json (Zeitstrahl der Startseite) aktuell.

Fuer jede Quelle in history.json["sources"] wird geprueft, ob es eine Version gibt, die noch nicht im Verlauf steht:
- "manifest": Version in der manifest.json des Standard-Branches (Browser-Extensions)
- "releases": veroeffentlichte GitHub-Releases (PC-Anwendungen, Mods)

Private Repos kann der Workflow nicht lesen; sie werden uebersprungen. Extensions melden sich zusaetzlich selbst
(scripts/update_portfolio_site.py), alles andere wird von Hand in history.json eingetragen.
"""
import base64
import json
import os
import urllib.error
import urllib.request

HISTORY_PATH = "history.json"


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


def sync(history):
    changed = False
    for project, source in history.get("sources", {}).items():
        try:
            for version, date in versions_of(source):
                changed = record(history, project, version, date) or changed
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
