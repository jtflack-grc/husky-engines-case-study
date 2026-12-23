"""Synthetic mutations of the case register, not new Husky records."""
import copy
import sys
import unittest
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"tools"))
from validate import DEFAULT, evaluate, impact, read

class IntegrityTests(unittest.TestCase):
    def setUp(self):
        self.d=read(DEFAULT)
    def row(self, group, id):
        return next(r for r in self.d[group] if r["id"]==id)
    def errs(self):
        return "\n".join(evaluate(self.d)[0])
    def evidence(self,id="S90",klass="P"):
        r=copy.deepcopy(self.d["sources"][0])
        r.update(id=id,classification=klass,locator="SYNTHETIC TEST FIXTURE",version="test",observation="Synthetic mutation only",acquired_at="2026-12-23T00:00:00Z",procedure="Test procedure",scope="Synthetic bounded population",requests=[])
        self.d["sources"].append(r)
        return id
    def test_snapshot(self):
        self.assertEqual(evaluate(self.d),([],[]))
        self.assertTrue(all(g["state"]=="held" for g in self.d["gates"]))
    def test_invalid_schema(self):
        self.d["gates"][0]["state"]="green"
        self.assertIn("Schema",self.errs())
    def test_missing_reference(self):
        self.row("claims","A01")["sources"].append("S99")
        self.assertIn("missing sources reference",self.errs())
    def test_duplicate_id(self):
        self.d["sources"].append(copy.deepcopy(self.d["sources"][0]))
        self.assertIn("duplicate ID",self.errs())
    def test_no_approval(self):
        self.row("gates","G01")["state"]="released"
        self.assertIn("needs explicit approval",self.errs())
    def test_unresolved_request(self):
        g=self.row("gates","G01");g.update(state="released",scope="Synthetic scope",approval={"approver":"Test owner","date":"2026-12-23","rationale":"Test","evidence":[self.evidence()]})
        self.assertIn("unresolved required requests",self.errs())
    def test_testimony_not_verification(self):
        a=self.row("claims","A01");a.update(state="verified",verification={"evidence":["S04"],"scope":"Synthetic scope","procedure":"Interview","reviewer":"Test owner","date":"2026-12-23"})
        self.assertIn("requires current primary/reperformed",self.errs())
    def test_verified_claim_valid_fixture(self):
        a=self.row("claims","A01");e=self.evidence();a["sources"].append(e)
        a.update(state="verified",verification={"evidence":[e],"scope":"Synthetic scope","procedure":"Test","reviewer":"Test owner","date":"2026-12-23"})
        self.assertEqual(self.errs(),"")
    def test_accepted_request_without_record(self):
        self.row("requests","E02")["state"]="accepted"
        self.assertIn("accepted request requires",self.errs())
    def test_conditional_expired(self):
        g=self.row("gates","G04");g.update(state="conditional",scope="Synthetic planning only",approval={"approver":"Test owner","date":"2026-12-23","rationale":"Test","evidence":[]},conditions={"owner":"Test owner","expires":"2026-12-22","allowed":"Design test","excluded":"Any effectiveness assertion"})
        self.assertIn("unexpired",self.errs())
    def test_conditional_no_restrictions(self):
        g=self.row("gates","G04");g.update(state="conditional",scope="Synthetic planning only",approval={"approver":"Test owner","date":"2026-12-23","rationale":"Test","evidence":[]})
        self.assertIn("conditional gate needs",self.errs())
    def test_cycle(self):
        self.row("gates","G01")["dependencies"]=["G04"]
        self.assertIn("cyclic gate dependency",self.errs())
    def test_superseded_source_flags(self):
        self.row("sources","S05").update(state="superseded",superseded_by=self.evidence())
        errors,flags=evaluate(self.d)
        self.assertEqual(errors,[])
        self.assertTrue(any("A01" in f for f in flags))
        self.assertIn("G04",impact(self.d,"S05"))
    def test_urgent_escalation_is_not_gate_release(self):
        self.assertEqual(self.row("gates","G02")["recommendation"],"refer for safety review")
        self.assertEqual(self.errs(),"")
    def test_g00_discovery_can_be_approved_without_primary(self):
        g=self.row("gates","G00");g.update(state="released",scope="Discovery only",approval={"approver":"Test owner","date":"2026-12-23","rationale":"Credible packet signal","evidence":["S12"]})
        self.assertEqual(self.errs(),"")
    def test_accepted_primary_and_full_release(self):
        e=self.evidence()
        g=self.row("gates","G06")
        for q in g["requests"]: self.row("requests",q).update(state="accepted",evidence=[e],acceptance_record={"reviewer":"Test owner","date":"2026-12-23","rationale":"Synthetic acceptance"})
        g.update(state="released",scope="Synthetic bounded decision",approval={"approver":"Test owner","date":"2026-12-23","rationale":"Test","evidence":[e]})
        self.assertEqual(self.errs(),"")
        self.row("sources",e).update(state="superseded",superseded_by=self.evidence("S91"))
        self.assertIn("superseded",self.errs())
if __name__=="__main__": unittest.main()
