/* Shared, count-driven Road to 500 Members display. No network calls, signup mutations or emails here. */
(function () {
  "use strict";
  const M = [{"n":20,"en":"Build Your AI Investing Assistant","ms":"Bina Pembantu Pelaburan AI Anda","enDesc":"Video walkthrough: connect Claude to a broker’s research or paper-portfolio tools and CommonQuant.ai to research investment ideas. Education only, not live order execution.","msDesc":"Video panduan: hubungkan Claude kepada alat kajian broker atau portfolio simulasi dan CommonQuant.ai untuk mengkaji idea pelaburan. Untuk pendidikan sahaja, bukan pelaksanaan pesanan sebenar."},{"n":50,"en":"Find Your Investing Personality","ms":"Kenali Gaya Pelaburan Anda","enDesc":"A practical worksheet to explore your goals, time horizon and tolerance for investment losses.","msDesc":"Lembaran kerja praktikal untuk memahami matlamat, tempoh dan toleransi anda terhadap kerugian pelaburan."},{"n":100,"en":"Build a Portfolio on Paper","ms":"Bina Portfolio Simulasi Anda","enDesc":"A hands-on walkthrough for practising a portfolio without putting real money at risk.","msDesc":"Panduan praktikal membina portfolio simulasi tanpa mempertaruhkan wang sebenar."},{"n":200,"en":"Research Like a Professional","ms":"Buat Kajian Seperti Profesional","enDesc":"An investment research checklist and AI-assisted examples that show how to question evidence and risk.","msDesc":"Senarai semak kajian pelaburan dan contoh berbantu AI untuk menilai bukti serta risiko."},{"n":350,"en":"Can Your Portfolio Survive a Crash?","ms":"Mampukah Portfolio Anda Hadapi Kejatuhan Pasaran?","enDesc":"A fictional-scenario stress test to practise understanding losses and preparing your own plan before a market downturn.","msDesc":"Ujian tekanan menggunakan senario rekaan untuk memahami kerugian dan menyediakan pelan anda sebelum kejatuhan pasaran."},{"n":500,"en":"Become a 1-Hour Investor","ms":"Jadi Pelabur 1 Jam","enDesc":"A bonus group workshop on the research and monthly review process, using educational examples.","msDesc":"Bengkel bonus berkumpulan tentang proses kajian dan semakan bulanan menggunakan contoh pendidikan."}];
  // Set a release to true only after its materials have been approved and actually made available.
  const RELEASED = new Set([]);
  const C = {en:{label:"Road to 500 Members",remaining:n=>n+" more to reach our goal.",checking:"Checking current total…",unavailable:"Current count unavailable. You can still join.",next:n=>"NEXT RELEASE · "+n+" MEMBERS",more:n=>n+" more "+(n===1?"member":"members"),nextUnknown:"Next milestone will be shown when the count is available.",goal:"ALL 500 MEMBERS REACHED",goalTitle:"Every milestone reached!",goalNote:"We'll email members when each bonus is ready.",roadmap:"See learning roadmap",reached:"Milestone reached · release being prepared",upcoming:"Upcoming milestone",released:"Released",fullTitle:"The 1-Hour Investor · Free to members",fullDate:"Complete course planned for Week 5 · 29 Jan 2027",fullValue:"Estimated educational value: US$299",fullNote:"All six lessons and the workbook together, regardless of the signup count. Later members receive access when available. Milestone bonuses are separate; no personal referral is required. We'll email you when resources are ready."},
  ms:{label:"Menuju 500 Ahli",remaining:n=>n+" lagi untuk mencapai sasaran.",checking:"Menyemak jumlah semasa…",unavailable:"Jumlah semasa belum tersedia. Anda masih boleh menyertai.",next:n=>"PELEPASAN SETERUSNYA · "+n+" AHLI",more:n=>n+" ahli lagi",nextUnknown:"Pencapaian seterusnya dipaparkan apabila jumlah semasa tersedia.",goal:"SASARAN 500 AHLI DICAPAI",goalTitle:"Semua pencapaian telah dicapai!",goalNote:"Kami akan menghantar e-mel apabila setiap bonus tersedia.",roadmap:"Lihat pelan pembelajaran",reached:"Sasaran dicapai · bonus sedang disediakan",upcoming:"Sasaran seterusnya",released:"Telah tersedia",fullTitle:"The 1-Hour Investor · Percuma untuk ahli",fullDate:"Kursus lengkap dirancang untuk Minggu 5 · 29 Jan 2027",fullValue:"Anggaran nilai pendidikan: US$299",fullNote:"Keenam-enam pelajaran dan buku kerja bersama-sama, tanpa mengira jumlah pendaftaran. Ahli yang menyertai kemudian akan mendapat akses apabila tersedia. Bonus pencapaian adalah berasingan; tiada syarat rujukan peribadi. Kami akan menghantar e-mel apabila bahan tersedia."}};
  const cache = new WeakMap();
  function build(root) {
    root.innerHTML = '<div class="ms-rm-track-wrap"><div class="ms-rm-track" aria-hidden="true"><div class="ms-rm-fill"></div></div><div class="ms-rm-dots"></div></div><p class="ms-rm-remaining" role="status" aria-live="polite"></p><div class="ms-rm-next"><p class="ms-rm-kicker"></p><strong class="ms-rm-next-title"></strong><p class="ms-rm-next-sub"></p></div><details class="ms-rm-details"><summary><span class="ms-rm-disclosure-icon" aria-hidden="true"></span><span class="ms-rm-summary"></span></summary><div class="ms-rm-rows"></div></details><div class="ms-rm-full"><p class="ms-rm-full-title"></p><p class="ms-rm-full-date"></p><details class="ms-rm-course-details"><summary class="ms-rm-full-value"></summary><p class="ms-rm-full-note"></p></details></div>';
    const q=s=>root.querySelector(s);
    const outer=q(".ms-rm-details"), dots=q(".ms-rm-dots"), rows=q(".ms-rm-rows"), buttons=[], entries=[];
    M.forEach((m,i)=>{
      const b=document.createElement("button");
      b.type="button";b.className="ms-rm-marker "+(i%2===0?"ms-rm-top":"ms-rm-bottom");
      b.style.setProperty("--pos",String(m.n/5)+"%");b.style.setProperty("--delay",String(-i*.56)+"s");
      b.innerHTML='<span class="ms-rm-marker-num">'+m.n+'</span><span class="ms-rm-dot" aria-hidden="true"></span>';
      dots.appendChild(b);buttons.push(b);
      const row=document.createElement("details");
      row.className="ms-rm-row";row.innerHTML='<summary><span class="ms-rm-row-dot" aria-hidden="true"></span><span class="ms-rm-row-count">'+m.n+'</span><span class="ms-rm-row-title"></span></summary><p class="ms-rm-row-desc"></p><p class="ms-rm-row-status"></p>';
      rows.appendChild(row);entries.push(row);
      b.addEventListener("click",()=>{outer.open=true;entries.forEach((item,j)=>{item.open=j===i});row.querySelector("summary").focus({preventScroll:true});});
    });
    const parts={q,outer,buttons,entries};
    cache.set(root,parts);
    const panel=root.closest(".ms-roadmap-panel");if(panel)panel.classList.add("ms-roadmap-ready");
    return parts;
  }
  function render(root,value,lang,loading){
    if(!root)return;
    const p=cache.get(root)||build(root),q=p.q;
    const l=lang==="ms"?"ms":"en", t=C[l], n=Number.isInteger(value)&&value>=0?value:null;
    const next=n===null?null:M.find(m=>m.n>n);
    const title=m=>m[l],desc=m=>m[l+"Desc"];
    q(".ms-rm-fill").style.width=(n===null?0:Math.min(100,n/5))+"%";
    q(".ms-rm-remaining").textContent=n===null?(loading?t.checking:t.unavailable):n>=500?t.goalTitle:t.remaining(500-n);
    q(".ms-rm-kicker").textContent=n===null?t.roadmap:next?t.next(next.n):t.goal;
    q(".ms-rm-next-title").textContent=n===null?t.nextUnknown:next?title(next):t.goalTitle;
    q(".ms-rm-next-sub").textContent=n===null?"":next?t.more(next.n-n):t.goalNote;
    q(".ms-rm-summary").textContent=t.roadmap;
    q(".ms-rm-full-title").textContent=t.fullTitle;q(".ms-rm-full-date").textContent=t.fullDate;
    q(".ms-rm-full-value").textContent=t.fullValue;q(".ms-rm-full-note").textContent=t.fullNote;
    M.forEach((m,i)=>{
      const b=p.buttons[i],r=p.entries[i],reached=n!==null&&n>=m.n,isNext=next===m,released=RELEASED.has(m.n);
      const status=released?t.released:reached?t.reached:t.upcoming;
      b.classList.toggle("is-reached",reached);b.classList.toggle("is-next",isNext);
      b.setAttribute("aria-label",m.n+" "+t.label+": "+title(m)+". "+status);
      if(isNext)b.setAttribute("aria-current","step");else b.removeAttribute("aria-current");
      b.querySelector(".ms-rm-dot").textContent=reached?"✓":"";
      r.classList.toggle("is-reached",reached);r.classList.toggle("is-next",isNext);
      r.querySelector(".ms-rm-row-title").textContent=title(m);
      r.querySelector(".ms-rm-row-desc").textContent=desc(m);
      r.querySelector(".ms-rm-row-status").textContent=status;
      r.querySelector(".ms-rm-row-dot").textContent=reached?"✓":"";
    });
  }
  window.MSRoadmap=render;
}());