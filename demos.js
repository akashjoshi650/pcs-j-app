const PAPERS = {
  mock: [
    ["The BSA, 2023 has how many sections?","170","167","358","531"],
    ["The BSA came into force on","1 July 2024","1 January 2024","25 December 2023","15 August 2024"],
    ["Definitions are in section","2","3","4","5"],
    ["Evidence may be given of facts in issue and relevant facts under section","3","5","9","14"],
    ["Res gestae is contained in section","4","6","8","10"],
    ["Things said or done by a conspirator fall under section","8","10","12","24"],
    ["Facts showing state of mind are relevant under section","12","6","14","17"],
    ["'Admission' is defined in section","15","17","22","25"],
    ["A confession to a police officer is barred by section","23(1)","22","24","26"],
    ["A confession in police custody may be proved if made in the immediate presence of","a Magistrate","a police inspector","a doctor","an advocate"],
    ["The discovery rule was explained in","Pulukuri Kottaya","Kashmira Singh","Khushal Rao","Anvar P.V."],
    ["A co-accused's confession is dealt with in section","24","30","22","138"],
    ["Statements of persons who cannot be called are under section","26","32","28","33"],
    ["Opinion of experts is under section","39","45","41","51"],
    ["Entries in books of account are under section","28","34","29","31"],
    ["Admitted facts need not be proved under section","53","51","58","56"],
    ["Oral evidence must be","direct","written","corroborated","on affidavit"],
    ["Primary evidence is defined in section","57","58","62","65"],
    ["Section 61 deals with","admissibility of electronic records","expert opinion","estoppel","leading questions"],
    ["Old section 65B corresponds to section","63","61","65","67"],
    ["The burden of proof is defined in section","104","101","106","110"],
    ["Burden of proving a fact especially within knowledge is under section","109","106","111","114"],
    ["Legitimacy of a child born during marriage is in section","116","112","118","120"],
    ["The presumption as to dowry death is in section","118","117","113","119"],
    ["Under section 119 the court","may presume certain facts","shall presume certain facts","treats them as conclusive","cannot presume any fact"],
    ["Estoppel is in section","121","115","125","131"],
    ["Competency of witnesses is in section","124","118","126","139"],
    ["Leading questions are dealt with in section","146","141","143","157"],
    ["The judge's power to put questions is in section","168","165","160","170"],
    ["Improper admission of evidence is not by itself a ground for new trial under section","169","167","164","170"]
  ],
  "paper-constitution": [["The Constitution came into force on", "26 January 1950", "26 November 1949", "15 August 1947", "26 January 1949"], ["The Constitution was adopted on", "26 November 1949", "26 January 1950", "9 December 1946", "15 August 1947"], ["India is described as a Union of States in Article", "1", "2", "3", "4"], ["Formation of new States is provided in Article", "3", "1", "2", "5"], ["Laws inconsistent with Fundamental Rights are void under Article", "13", "12", "14", "32"], ["'State' for Part III is defined in Article", "12", "13", "36", "152"], ["Equality before law is in Article", "14", "15", "16", "19"], ["Abolition of untouchability is in Article", "17", "18", "15", "23"], ["Abolition of titles is in Article", "18", "17", "16", "19"], ["The six freedoms are found in Article", "19", "20", "21", "22"], ["Protection against double jeopardy is in Article", "20(2)", "20(1)", "21", "22(1)"], ["Protection of life and personal liberty is in Article", "21", "19", "20", "22"], ["The right to education is in Article", "21A", "45", "51A", "29"], ["Protection against arrest and detention is in Article", "22", "20", "21", "23"], ["Employment of children in factories is prohibited by Article", "24", "23", "39", "45"], ["Minorities' right to establish educational institutions is in Article", "30", "29", "28", "25"], ["The right to constitutional remedies is in Article", "32", "226", "31", "136"], ["The Directive Principles are in Part", "IV", "III", "IVA", "V"], ["Uniform civil code is mentioned in Article", "44", "40", "48", "50"], ["Separation of judiciary from executive is in Article", "50", "44", "39A", "51"], ["Fundamental Duties are in Article", "51A", "51", "48A", "49"], ["The pardoning power of the President is in Article", "72", "74", "123", "161"], ["The President's power to make ordinances is in Article", "123", "213", "111", "143"], ["The Supreme Court is established under Article", "124", "214", "131", "141"], ["The original jurisdiction of the Supreme Court is in Article", "131", "132", "136", "143"], ["Special leave to appeal is in Article", "136", "134", "133", "142"], ["Law declared by the Supreme Court binds all courts under Article", "141", "142", "144", "137"], ["The advisory jurisdiction of the Supreme Court is in Article", "143", "131", "136", "139"], ["The power of High Courts to issue writs is in Article", "226", "32", "227", "228"], ["Superintendence of High Courts over courts is in Article", "227", "226", "235", "228"], ["Appointment of district judges is in Article", "233", "234", "235", "236"], ["Control over subordinate courts is vested in the High Court by Article", "235", "233", "227", "237"], ["Residuary legislative power is in Article", "248", "246", "254", "249"], ["Repugnancy between Union and State law is dealt with in Article", "254", "246", "248", "251"], ["The right to property is now in Article", "300A", "31", "19(1)(f)", "300"], ["A National Emergency is proclaimed under Article", "352", "356", "360", "365"], ["The amending power is in Article", "368", "356", "370", "13"], ["The basic structure doctrine was laid down in", "Kesavananda Bharati", "Golaknath", "Shankari Prasad", "A.K. Gopalan"], ["The right to privacy was held to be a fundamental right in", "K.S. Puttaswamy", "M.P. Sharma", "Kharak Singh", "Shreya Singhal"], ["The 'procedure established by law' under Article 21 must be fair, just and reasonable as per", "Maneka Gandhi", "A.K. Gopalan", "ADM Jabalpur", "Golaknath"]],
  "paper-penal": [["The Bharatiya Nyaya Sanhita came into force on", "1 July 2024", "1 April 2024", "26 January 2024", "25 December 2023"], ["The number of sections in the BNS is", "358", "511", "531", "170"], ["General exceptions begin at BNS section", "14", "76", "34", "101"], ["The right of private defence begins at BNS section", "34", "96", "14", "45"], ["Common intention is in BNS section", "3(5)", "61", "190", "45"], ["Abetment is defined in BNS section", "45", "107", "61", "3(5)"], ["Criminal conspiracy is in BNS section", "61", "120", "45", "111"], ["Attempt to commit offences is generally punished under BNS section", "62", "511", "61", "109"], ["Nothing done by a child under seven is an offence under BNS section", "20", "21", "82", "22"], ["Unsoundness of mind is in BNS section", "22", "84", "23", "20"], ["Rape is defined in BNS section", "63", "375", "64", "69"], ["Culpable homicide is defined in BNS section", "100", "101", "103", "105"], ["Murder is defined in BNS section", "101", "100", "103", "302"], ["Punishment for murder is in BNS section", "103", "101", "302", "105"], ["Causing death by negligence is in BNS section", "106", "105", "304A", "108"], ["Dowry death is in BNS section", "80", "304B", "85", "86"], ["Cruelty by husband or relatives is punished under BNS section", "85", "498A", "80", "84"], ["Organised crime is dealt with in BNS section", "111", "113", "109", "310"], ["A terrorist act is in BNS section", "113", "111", "150", "152"], ["Acts endangering sovereignty, unity and integrity of India are in BNS section", "152", "124A", "147", "196"], ["Wrongful restraint is in BNS section", "126", "127", "339", "128"], ["Theft is defined in BNS section", "303", "378", "304", "309"], ["Snatching, a new offence, is in BNS section", "304", "303", "309", "310"], ["Extortion is in BNS section", "308", "309", "383", "310"], ["Robbery is in BNS section", "309", "310", "308", "392"], ["Dacoity is in BNS section", "310", "309", "395", "311"], ["Criminal breach of trust is in BNS section", "316", "318", "405", "314"], ["Cheating is in BNS section", "318", "316", "420", "319"], ["Forgery is in BNS section", "336", "463", "338", "340"], ["Defamation is in BNS section", "356", "499", "351", "354"], ["Criminal intimidation is in BNS section", "351", "503", "356", "352"], ["The IPC section for murder was", "302", "300", "304", "307"], ["The IPC section for cheating and delivery of property was", "420", "415", "406", "417"], ["The IPC section for common intention was", "34", "149", "120B", "107"], ["The IPC section for unlawful assembly was", "141", "146", "149", "159"], ["Affray in the IPC was in section", "159", "141", "146", "160"], ["A new form of punishment added by the BNS is", "community service", "whipping", "transportation", "forfeiture of all property"], ["The minimum number of persons for dacoity is", "five", "two", "three", "seven"], ["The minimum number of persons for an unlawful assembly is", "five", "two", "three", "ten"], ["'Actus non facit reum nisi mens sit rea' concerns", "the need for a guilty mind", "double jeopardy", "burden of proof", "territorial jurisdiction"]],
  "paper-civil": [["The Indian Contract Act was enacted in", "1872", "1882", "1908", "1930"], ["'Proposal' is defined in Contract Act section", "2(a)", "2(b)", "2(h)", "10"], ["'Contract' is defined in section", "2(h)", "2(e)", "2(g)", "10"], ["The essentials of a valid contract are stated in section", "10", "2(h)", "23", "25"], ["Free consent is defined in section", "14", "13", "15", "16"], ["Coercion is defined in section", "15", "16", "17", "18"], ["Undue influence is defined in section", "16", "15", "17", "19"], ["Fraud is defined in section", "17", "18", "16", "20"], ["Lawful consideration and object are dealt with in section", "23", "25", "24", "27"], ["An agreement without consideration is void, with exceptions, under section", "25", "23", "26", "10"], ["An agreement in restraint of trade is void under section", "27", "26", "28", "30"], ["Wagering agreements are void under section", "30", "29", "31", "27"], ["Frustration of contract is in section", "56", "32", "65", "73"], ["Compensation for breach is in section", "73", "74", "75", "56"], ["Liquidated damages and penalty are in section", "74", "73", "72", "75"], ["The leading case on a minor's agreement is", "Mohori Bibee v Dharmodas Ghose", "Balfour v Balfour", "Carlill v Carbolic Smoke Ball", "Hadley v Baxendale"], ["The leading case on remoteness of damages in contract is", "Hadley v Baxendale", "Donoghue v Stevenson", "Lalman Shukla v Gauri Datt", "Derry v Peek"], ["The Transfer of Property Act was enacted in", "1882", "1872", "1908", "1925"], ["'Transfer of property' is defined in TPA section", "5", "3", "6", "8"], ["Spes successionis cannot be transferred under section", "6(a)", "5", "7", "43"], ["The rule against perpetuity is in section", "14", "13", "15", "16"], ["Transfer for the benefit of an unborn person is in section", "13", "14", "5", "20"], ["The doctrine of election is in section", "35", "38", "41", "52"], ["Transfer by an ostensible owner is in section", "41", "43", "52", "53"], ["Feeding the grant by estoppel is in section", "43", "41", "53A", "48"], ["Lis pendens is in section", "52", "53", "41", "54"], ["Fraudulent transfer is in section", "53", "53A", "52", "55"], ["Part performance is in section", "53A", "53", "54", "52"], ["'Sale' is defined in section", "54", "58", "105", "122"], ["'Mortgage' is defined in section", "58", "54", "100", "105"], ["'Lease' is defined in section", "105", "118", "122", "107"], ["'Gift' is defined in section", "122", "105", "118", "126"], ["The Code of Civil Procedure was enacted in", "1908", "1882", "1872", "1963"], ["A decree is defined in CPC section", "2(2)", "2(9)", "2(14)", "2(12)"], ["Res sub judice is in CPC section", "10", "11", "9", "12"], ["Res judicata is in CPC section", "11", "10", "47", "13"], ["Rejection of a plaint is in", "Order 7 Rule 11", "Order 6 Rule 17", "Order 7 Rule 10", "Order 8 Rule 1"], ["Amendment of pleadings is in", "Order 6 Rule 17", "Order 7 Rule 11", "Order 1 Rule 10", "Order 23 Rule 1"], ["Temporary injunctions are in", "Order 39", "Order 38", "Order 40", "Order 37"], ["Inherent powers of the court are saved by CPC section", "151", "115", "148A", "152"]]
};

function paper(el, Q) {
    const start = () => {
      const qs = Q.map((q) => ({ t: q[0], a: q[1], o: q.slice(1).sort(() => Math.random() - 0.5) })).sort(() => Math.random() - 0.5);
      el.innerHTML = qs.map((q, i) => `<fieldset style="border:1px solid var(--line);border-radius:12px;margin:0 0 12px;padding:10px 14px"><p><b>${i + 1}. ${q.t}</b></p>${q.o.map((o) => `<label style="display:block;padding:6px 0"><input type="radio" name="m${i}" value="${o}"> ${o}</label>`).join("")}<p class="ans" hidden></p></fieldset>`).join("") + `<button type="button" class="btn">Submit test</button><p role="status" aria-live="polite"></p>`;
      const btn = el.querySelector(".btn"), out = el.querySelector("[role=status]");
      let done = false;
      btn.addEventListener("click", () => {
        if (done) { start(); el.scrollIntoView(); return; }
        done = true;
        let r = 0, w = 0;
        el.querySelectorAll("fieldset").forEach((f, i) => {
          const c = f.querySelector("input:checked"), q = qs[i], p = f.querySelector(".ans");
          if (c) c.value === q.a ? r++ : w++;
          f.querySelectorAll("input").forEach((x) => (x.disabled = true));
          p.hidden = false;
          p.textContent = (!c ? "Skipped. " : c.value === q.a ? "Correct. " : "Wrong. ") + "Answer: " + q.a;
        });
        out.innerHTML = `<b>Score ${(r * 2 - w * 0.66).toFixed(2)} / 60</b> · ${r} right, ${w} wrong, ${qs.length - r - w} skipped`;
        btn.textContent = "Try again";
      });
    };
    start();
}

function omr(el, year) {
  const store = "pcsj-omr-" + year;
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(store)) || {}; } catch {}
  let paperNo = 2, timer = null;
  const draw = () => {
    clearInterval(timer);
    const s = saved[paperNo] || { n: 150, a: {} };
    el.innerHTML = `<p><label>Paper <select data-p><option value="1">I: General Knowledge (1 mark)</option><option value="2">II: Law (2 marks)</option></select></label>
      <label>Questions <input data-n type="number" min="1" max="200" value="${s.n}" style="width:5em"></label></p>
      <p><button type="button" class="btn ghost" data-t>Start 2-hour timer</button> <span data-clock></span></p>
      <div data-rows></div>
      <p><label>Answer key, in order (A to D, * to skip a question)<br><textarea data-key rows="4" style="width:100%"></textarea></label></p>
      <p><label><input type="checkbox" data-neg checked> Cut one third for a wrong answer</label></p>
      <p><button type="button" class="btn" data-go>Check score</button> <button type="button" class="btn ghost" data-clear>Clear answers</button></p><p role="status" aria-live="polite"></p>`;
    const $ = (q) => el.querySelector(q);
    const keep = () => { saved[paperNo] = s; try { localStorage.setItem(store, JSON.stringify(saved)); } catch {} };
    $("[data-p]").value = paperNo;
    $("[data-rows]").innerHTML = Array.from({ length: s.n }, (_, i) => `<div role="radiogroup" aria-label="Question ${i + 1}" style="display:flex;gap:14px;align-items:center;padding:4px 0"><b style="width:2.6em">${i + 1}</b>${["A", "B", "C", "D"].map((o) => `<label><input type="radio" name="o${year}-${i}" value="${o}" ${s.a[i] === o ? "checked" : ""}> ${o}</label>`).join("")}</div>`).join("");
    $("[data-rows]").addEventListener("change", (e) => { s.a[e.target.name.split("-")[1]] = e.target.value; keep(); });
    $("[data-p]").addEventListener("change", (e) => { paperNo = Number(e.target.value); draw(); });
    $("[data-n]").addEventListener("change", (e) => { s.n = Math.min(200, Math.max(1, Number(e.target.value) || 150)); keep(); draw(); });
    $("[data-clear]").addEventListener("click", () => { s.a = {}; keep(); draw(); });
    $("[data-t]").addEventListener("click", () => {
      clearInterval(timer);
      const end = Date.now() + 7200000;
      timer = setInterval(() => {
        if (!el.isConnected) return clearInterval(timer);
        const left = Math.max(0, Math.round((end - Date.now()) / 1000));
        $("[data-clock]").textContent = left ? `${Math.floor(left / 3600)}h ${Math.floor(left / 60) % 60}m ${left % 60}s left` : "Time is up.";
        if (!left) clearInterval(timer);
      }, 1000);
    });
    $("[data-go]").addEventListener("click", () => {
      const key = $("[data-key]").value.toUpperCase().replace(/[^ABCD*]/g, "");
      const out = $("[role=status]");
      if (key.length !== s.n) { out.textContent = `The key has ${key.length} answers; this sheet has ${s.n} questions.`; return; }
      let r = 0, w = 0, t = 0;
      const marks = paperNo, wrong = [];
      [...key].forEach((k, i) => {
        if (k === "*") return;
        t++;
        if (!s.a[i]) return;
        if (s.a[i] === k) r++; else { w++; wrong.push(i + 1); }
      });
      const score = r * marks - ($("[data-neg]").checked ? w * marks * 0.33 : 0);
      out.innerHTML = `<b>Score ${score.toFixed(2)} / ${t * marks}</b> · ${r} right, ${w} wrong, ${t - r - w} skipped${wrong.length ? "<br>Revise questions: " + wrong.join(", ") : ""}`;
    });
  };
  draw();
}

window.Demos = {};
Object.keys(PAPERS).forEach((k) => (window.Demos[k] = (el) => paper(el, PAPERS[k])));
[2022, 2018, 2016, 2015, 2013, 2012].forEach((y) => (window.Demos["omr-" + y] = (el) => omr(el, y)));
