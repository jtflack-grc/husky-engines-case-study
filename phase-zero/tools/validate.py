"""Validate syntax, references and decision-record integrity, not evidence authenticity."""
from __future__ import annotations
import argparse
from datetime import date
import json
from pathlib import Path
from jsonschema import Draft202012Validator, FormatChecker

ROOT = Path(__file__).resolve().parents[1]
SCHEMA = ROOT / "schema" / "register.schema.json"
DEFAULT = ROOT / "data" / "husky.json"

def read(path):
    return json.loads(Path(path).read_text(encoding="utf-8"))

def evaluate(data, as_of=None):
    """Return errors and review flags; a valid held gate is NOT a pass of the control."""
    schema = Draft202012Validator(read(SCHEMA), format_checker=FormatChecker())
    errors = [f"Schema {'.'.join(map(str, e.absolute_path))}: {e.message}" for e in schema.iter_errors(data)]
    flags = []
    if errors:
        return errors, flags
    today = date.fromisoformat(as_of or data["meta"]["as_of"])
    kinds = ("sources", "claims", "boundaries", "findings", "requests", "gates")
    index = {}
    for kind in kinds:
        for row in data[kind]:
            i = row["id"]
            if i in index:
                errors.append(f"{i}: duplicate ID")
            index[i] = row
    def exists(row, key):
        for ref in row[key]:
            if ref not in index:
                errors.append(f"{row['id']}: missing {key} reference {ref}")
    for kind in kinds:
        for row in data[kind]:
            for key in ("sources","claims","requests","gates","evidence","dependencies"):
                if key in row:
                    exists(row,key)
            for key in ("verification","approval"):
                rec = row.get(key)
                if rec:
                    for ref in rec["evidence"]:
                        if ref not in index:
                            errors.append(f"{row['id']}: missing {key} evidence {ref}")
    if errors:
        return errors, flags
    def current(ref): return index[ref]["state"] == "current"
    def primary(ref): return current(ref) and index[ref]["classification"] in ("P","R")
    def stale(row, refs, severe=False):
        for ref in refs:
            if not current(ref):
                (errors if severe else flags).append(f"{row['id']}: reopen review; {ref} is superseded")
    def review_date(i, rec):
        if date.fromisoformat(rec["date"]) > today:
            errors.append(f"{i}: decision record dated after evaluation date")
    for row in data["sources"]:
        if row["classification"] in ("P","R") and not all(row[k] for k in ("acquired_at","procedure","scope")):
            errors.append(f"{row['id']}: primary/reperformed evidence needs acquisition, procedure and scope")
        if row["state"] == "superseded":
            repl = row["superseded_by"]
            if not repl or repl not in index or not repl.startswith("S") or repl == row["id"] or not current(repl):
                errors.append(f"{row['id']}: supersession must identify a different current source")
        elif row["superseded_by"] is not None:
            errors.append(f"{row['id']}: current source cannot identify a replacement")
    for row in data["claims"]:
        i = row["id"]
        stale(row, row["sources"], row["state"] == "verified")
        if row["state"] == "verified":
            v = row["verification"]
            if not v or not v["evidence"] or not all(primary(r) for r in v["evidence"]):
                errors.append(f"{i}: verified claim requires current primary/reperformed evidence and a documented procedure")
            if v:
                review_date(i,v)
                if not set(v["evidence"]).issubset(row["sources"]):
                    errors.append(f"{i}: verification evidence must also appear in sources")
        elif not row["requests"] or row["verification"]:
            errors.append(f"{i}: unverified claim requires resolution request and no verification record")
    for row in data["boundaries"]:
        stale(row,row["sources"],row["state"]=="verified")
        if row["state"]=="verified" and (not any(primary(r) for r in row["sources"]) or any(index[r]["state"]!="accepted" for r in row["requests"])):
            errors.append(f"{row['id']}: verified boundary requires primary evidence and accepted requests")
    for row in data["findings"]:
        stale(row,row["sources"],row["state"]!="preliminary")
        if row["state"]!="preliminary" and not any(primary(r) for r in row["sources"]):
            errors.append(f"{row['id']}: confirmed/closed finding lacks primary evidence")
    for row in data["requests"]:
        rec=row["acceptance_record"]
        if row["state"]=="accepted":
            if not rec or not row["evidence"] or not all(primary(r) for r in row["evidence"]):
                errors.append(f"{row['id']}: accepted request requires current primary evidence and reviewer rationale")
            if rec: review_date(row["id"],rec)
        elif rec:
            errors.append(f"{row['id']}: acceptance must not exist for a non-accepted request")
        stale(row,row["evidence"],row["state"]=="accepted")
    # Directed prerequisites must be acyclic even while held.
    active,done=set(),set()
    def visit(i):
        if i in active:
            errors.append(f"{i}: cyclic gate dependency")
            return
        if i in done: return
        active.add(i)
        for dep in index[i]["dependencies"]: visit(dep)
        active.remove(i);done.add(i)
    for row in data["gates"]: visit(row["id"])
    for row in data["gates"]:
        i,state,approval = row["id"],row["state"],row["approval"]
        stale(row,row["sources"],state=="released")
        if state in ("held","referred"):
            if approval or row["conditions"]:
                errors.append(f"{i}: held/referred gate cannot have a release approval or conditions")
            continue
        if not approval or not row["scope"]:
            errors.append(f"{i}: {state} gate needs explicit approval and scope")
        if approval:
            review_date(i,approval)
            stale(row,approval["evidence"],True)
        if state=="conditional":
            c=row["conditions"]
            if not c or date.fromisoformat(c["expires"])<today:
                errors.append(f"{i}: conditional gate needs unexpired owner, permitted and excluded actions")
            # Conditional release is never treated as a completed prerequisite.
            continue
        if row["conditions"]:
            errors.append(f"{i}: fully released gate cannot carry conditional limits")
        if any(index[r]["state"]!="accepted" for r in row["requests"]):
            errors.append(f"{i}: release has unresolved required requests")
        if any(index[r]["state"]!="released" for r in row["dependencies"]):
            errors.append(f"{i}: release has unresolved gate prerequisites")
        if i!="G00":
            if not approval or not approval["evidence"] or not all(primary(r) for r in approval["evidence"]):
                errors.append(f"{i}: release requires current primary/reperformed approval evidence")
            elif i=="G04" and not any(index[r]["classification"]=="R" for r in approval["evidence"]):
                errors.append(f"{i}: operating effectiveness release requires reperformed test evidence")
            if approval:
                accepted={r for q in row["requests"] for r in index[q]["evidence"]}
                if not accepted.issubset(approval["evidence"]):
                    errors.append(f"{i}: approval omits accepted prerequisite evidence")
    return errors, flags

def impact(data, source_id):
    """Conservative dependency traversal; relevance links are not necessarily required gates."""
    if source_id not in {r["id"] for r in data["sources"]}: raise ValueError("Unknown source ID")
    touched={source_id}
    # Walk source request associations and reverse references to fixed point.
    sources={s["id"]:s for s in data["sources"]}
    touched.update(sources[source_id]["requests"])
    changed=True
    while changed:
        before=len(touched)
        for kind in ("claims","boundaries","findings","requests","gates"):
            for r in data[kind]:
                pointers=set(sum((r.get(k,[]) for k in ("sources","claims","requests","evidence","dependencies")),[]))
                for k in ("approval","verification"):
                    if r.get(k): pointers.update(r[k]["evidence"])
                if r["id"] in touched or pointers & touched:
                    touched.add(r["id"])
                    if kind=="requests": touched.update(r["gates"])
                    if kind=="claims": touched.update(r["requests"])
        changed=len(touched)!=before
    return sorted(touched-{source_id})
def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--data",default=DEFAULT,type=Path)
    p.add_argument("--as-of",help="ISO evaluation date; defaults to snapshot date for reproducibility")
    p.add_argument("--impact",help="Preview records potentially affected by a source change")
    args=p.parse_args()
    data=read(args.data)
    errors,flags=evaluate(data,args.as_of)
    for x in errors: print("ERROR",x)
    for x in flags: print("REVIEW",x)
    if not errors and args.impact: print("Potentially affected:", ", ".join(impact(data,args.impact)))
    print(f"{len(errors)} integrity errors; {len(flags)} review flags. Not an assurance conclusion.")
    return bool(errors)
if __name__=="__main__": raise SystemExit(main())
