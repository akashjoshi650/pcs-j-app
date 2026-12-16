window.Demos = {
  mock(el) {
    // [question, right, wrong, wrong, wrong]
    const Q = [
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
    ];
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
};
