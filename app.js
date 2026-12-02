const roles = [
 {title:"Full Stack Developer Intern",dept:"Tech",type:"Internship",location:"Remote / Jaipur",skills:"React Next.js Node TypeScript APIs",desc:"Build scalable web experiences across the frontend and backend. Collaborate with the engineering team to ship useful product features."},
 {title:"Backend Developer Intern",dept:"Tech",type:"Internship",location:"Remote / Jaipur",skills:"Node Python Go PostgreSQL APIs",desc:"Help build reliable backend services, APIs, database structures and secure application workflows."},
 {title:"AI/ML Engineer Intern",dept:"Tech",type:"Internship",location:"Remote / Jaipur",skills:"Python AI ML LLM agents",desc:"Contribute to AI-powered products, intelligent workflows and machine-learning experiments."},
 {title:"QA Testing Intern",dept:"Tech",type:"Internship",location:"Remote / Jaipur",skills:"Testing QA automation bugs",desc:"Improve product quality through test planning, careful validation and clear bug reporting."},
 {title:"UI/UX Design Intern",dept:"Tech",type:"Internship",location:"Remote / Jaipur",skills:"Figma UX UI prototyping",desc:"Turn complex product workflows into clear, accessible and intuitive user experiences."},
 {title:"HR & Talent Acquisition Intern",dept:"Business",type:"Internship",location:"Remote / Jaipur",skills:"HR recruitment communication",desc:"Support hiring operations and help build a thoughtful, high-performing team."},
 {title:"Business Development Intern",dept:"Business",type:"Internship",location:"Remote / Jaipur",skills:"Sales business clients outreach",desc:"Support client research, outreach and business development activities."},
 {title:"Campus Ambassador / Campus Relations Intern",dept:"Marketing & Growth",type:"Internship",location:"Remote / Jaipur",skills:"Campus students community",desc:"Build relationships with colleges and connect students with Cynbit opportunities."},
 {title:"Social Media & Brand Intern",dept:"Marketing & Growth",type:"Internship",location:"Remote / Jaipur",skills:"Social media branding content",desc:"Help grow Cynbit's online community through consistent, engaging brand content."},
 {title:"Content Marketing Intern",dept:"Marketing & Growth",type:"Internship",location:"Remote / Jaipur",skills:"Writing SEO content",desc:"Create useful content that communicates Cynbit's products, services and engineering perspective."},
 {title:"Growth Marketing Intern",dept:"Marketing & Growth",type:"Internship",location:"Remote / Jaipur",skills:"Growth marketing acquisition analytics",desc:"Plan and test campaigns that improve awareness, acquisition and engagement."},
 {title:"Digital Marketing Intern",dept:"Marketing & Growth",type:"Internship",location:"Remote / Jaipur",skills:"Digital marketing SEO analytics",desc:"Support data-informed marketing initiatives and improve digital visibility."},
 {title:"Business Development Executive",dept:"Business",type:"Full-time",location:"Remote / Jaipur",skills:"Sales client acquisition",desc:"Develop new business relationships and support client acquisition."},
 {title:"Content Strategist",dept:"Marketing & Growth",type:"Full-time",location:"Remote / Jaipur",skills:"Content SEO strategy",desc:"Shape content strategy and communicate Cynbit's value across digital channels."},
 {title:"Growth Manager",dept:"Marketing & Growth",type:"Full-time",location:"Remote / Jaipur",skills:"Growth lead generation strategy",desc:"Lead growth initiatives, acquisition experiments and measurable marketing strategy."},
 {title:"Marketing Executive",dept:"Marketing & Growth",type:"Full-time",location:"Remote / Jaipur",skills:"Marketing brand campaigns",desc:"Drive brand presence and coordinate marketing campaigns."},
 {title:"DevOps / Cloud Engineer",dept:"Tech",type:"Full-time",location:"Remote / Jaipur",skills:"AWS Docker CI CD cloud",desc:"Build and maintain cloud infrastructure, deployment pipelines and operational tooling."},
 {title:"Backend Developer",dept:"Tech",type:"Full-time",location:"Remote / Jaipur",skills:"Backend APIs databases",desc:"Develop and maintain scalable backend services and APIs."},
 {title:"AI Engineer",dept:"Tech",type:"Full-time",location:"Remote / Jaipur",skills:"AI agents Python LLM",desc:"Engineer AI-powered systems and autonomous agent workflows."},
 {title:"Full Stack Developer",dept:"Tech",type:"Full-time",location:"Remote / Jaipur",skills:"React Next.js Node Python",desc:"Build and maintain full-stack product experiences across Cynbit's digital ecosystem."}
];
const search = document.querySelector("#search"), department = document.querySelector("#department"), locationFilter = document.querySelector("#location"), grid = document.querySelector("#role-grid"), empty = document.querySelector("#empty-state"), label = document.querySelector("#results-label");
let activeDept = "all";
function filteredRoles(){
 const q=search.value.trim().toLowerCase();
 return roles.filter(r=>(activeDept==="all"||r.dept===activeDept)&&(department.value==="all"||r.dept===department.value)&&(locationFilter.value==="all"||r.location.includes(locationFilter.value))&&(!q||`${r.title} ${r.dept} ${r.skills} ${r.type}`.toLowerCase().includes(q)));
}
function render(){
 const list=filteredRoles();
 grid.innerHTML=list.map(r=>`<article class="role-card"><div class="card-top"><span class="dept-tag">${r.dept}</span><span class="type-tag">${r.type}</span></div><h3>${r.title}</h3><p>${r.desc}</p><div class="card-bottom"><span>⌖ ${r.location}</span><button class="details-btn" data-role="${roles.indexOf(r)}">View details <span>↗</span></button></div></article>`).join("");
 empty.hidden=list.length!==0;grid.hidden=list.length===0;
 label.textContent=`Showing ${list.length} ${list.length===1?"opportunity":"opportunities"}`;
 document.querySelector("#total-count").textContent=roles.length;
 document.querySelectorAll(".chip").forEach(c=>c.classList.toggle("active",c.dataset.filter===activeDept));
}
function reset(){search.value="";department.value="all";locationFilter.value="all";activeDept="all";render()}
[search,department,locationFilter].forEach(el=>el.addEventListener("input",render));
document.querySelectorAll(".chip").forEach(c=>c.addEventListener("click",()=>{activeDept=c.dataset.filter;department.value="all";render()}));
document.querySelector("#reset").addEventListener("click",reset);
document.querySelector("#clear-empty").addEventListener("click",reset);
const modal=document.querySelector("#modal");
function closeModal(){modal.hidden=true}
grid.addEventListener("click",e=>{const btn=e.target.closest("[data-role]");if(!btn)return;const r=roles[Number(btn.dataset.role)];document.querySelector("#modal-dept").textContent=`${r.dept.toUpperCase()} · ${r.type.toUpperCase()}`;document.querySelector("#modal-title").textContent=r.title;document.querySelector("#modal-description").textContent=r.desc;document.querySelector("#modal-meta").innerHTML=[r.location,r.type,...r.skills.split(" ").slice(0,4)].map(x=>`<span>${x}</span>`).join("");document.querySelector("#apply-link").href=`mailto:opportunities@cynbit.in?subject=${encodeURIComponent("Application enquiry: "+r.title)}&body=${encodeURIComponent("Hello Cynbit team,\n\nI am interested in the "+r.title+" opportunity. Please share the application process and current requirements.\n\nPortfolio: \nGitHub: \n\nRegards")}`;modal.hidden=false;document.querySelector("#modal-close").focus()});
document.querySelector("#modal-close").addEventListener("click",closeModal);document.querySelector("#modal-done").addEventListener("click",closeModal);
modal.addEventListener("click",e=>{if(e.target===modal)closeModal()});document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
render();