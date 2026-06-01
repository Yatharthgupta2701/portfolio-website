// Cursor
const cur=document.getElementById('cursor'),ring=document.getElementById('cursor-ring');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;cur.style.left=mx+'px';cur.style.top=my+'px'});
(function loop(){rx+=(mx-rx)*.12;ry+=(my-ry)*.12;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(loop)})();

// Theme toggle
const html=document.documentElement;
const chk=document.getElementById('themeCheck');

// Default: dark (checkbox unchecked = dark)
chk.checked=false;

chk.addEventListener('change',()=>{
  const isDark=!chk.checked;
  html.setAttribute('data-theme', isDark ? 'dark' : 'light');
  // Re-trigger skill bars when theme switches (they may have already animated)
});

// Typing
const roles=["Aspiring Full Stack Developer","MERN Stack Learner","Computer Engineering Student","ML Explorer & Builder"];
let ri=0,ci=0,del=false;
const typed=document.getElementById('typed');
function type(){
  const w=roles[ri];
  if(!del){typed.textContent=w.slice(0,++ci);if(ci===w.length){del=true;setTimeout(type,1800);return}}
  else{typed.textContent=w.slice(0,--ci);if(ci===0){del=false;ri=(ri+1)%roles.length}}
  setTimeout(type,del?42:88);
}
type();

// Navbar
const nb=document.getElementById('navbar');
window.addEventListener('scroll',()=>{
  nb.classList.toggle('solid',scrollY>60);
  document.getElementById('scrolltop').classList.toggle('vis',scrollY>400);
});

// Intersection observer
const io=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(!e.isIntersecting)return;
    e.target.classList.add('vis');
    e.target.querySelectorAll('[data-target]').forEach(n=>{
      const t=+n.dataset.target,step=Math.ceil(t/40);let c=0;
      const iv=setInterval(()=>{c=Math.min(c+step,t);n.textContent=c+(t===100?'%':'+');if(c>=t)clearInterval(iv)},30);
    });
    io.unobserve(e.target);
  });
},{threshold:.15});
document.querySelectorAll('.fade-reveal,.tl-item').forEach(el=>io.observe(el));

const io2=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(!e.isIntersecting)return;
    e.target.querySelectorAll('.bar-fill').forEach(b=>b.style.width=b.dataset.w+'%');
    io2.unobserve(e.target);
  });
},{threshold:.2});
document.querySelectorAll('.skill-cat').forEach(el=>io2.observe(el));

// 3D tilt on project cards
document.querySelectorAll('.proj-card').forEach(card=>{
  card.addEventListener('mousemove',e=>{
    const r=card.getBoundingClientRect();
    const x=((e.clientX-r.left)/r.width-.5)*14;
    const y=((e.clientY-r.top)/r.height-.5)*-14;
    card.style.transform=`translateY(-6px) perspective(700px) rotateX(${y}deg) rotateY(${x}deg)`;
  });
  card.addEventListener('mouseleave',()=>card.style.transform='');
});

// Contact form
function submitForm(btn){
  btn.textContent='Sending…';btn.disabled=true;
  setTimeout(()=>{
    btn.textContent='✓ Message Sent!';btn.style.background='#2a6b42';
    setTimeout(()=>{btn.textContent='Send Message →';btn.style.background='';btn.disabled=false},3000);
  },1100);
}

// ================= EMAILJS =================

emailjs.init("dVskHI2Lhw83LDMdI");

const form = document.getElementById("contact-form");
const submitBtn = document.querySelector(".btn-submit");

// DAILY LIMIT
const MAX_EMAILS_PER_DAY = 2;

form.addEventListener("submit", function(e) {
    e.preventDefault();

    // Get today's date
    const today = new Date().toLocaleDateString();

    // Stored data
    let storedDate = localStorage.getItem("emailDate");
    let emailCount = localStorage.getItem("emailCount");

    // Reset count if new day
    if (storedDate !== today) {
        localStorage.setItem("emailDate", today);
        localStorage.setItem("emailCount", 0);

        storedDate = today;
        emailCount = 0;
    }

    emailCount = parseInt(emailCount);

    // LIMIT CHECK
    if (emailCount >= MAX_EMAILS_PER_DAY) {

        submitBtn.innerHTML = "Daily Limit Reached";

        submitBtn.style.background = "#e74c3c";

        setTimeout(() => {
            submitBtn.innerHTML = "Send Message →";
            submitBtn.style.background = "";
        }, 3000);

        return;
    }

    // Loading State
    submitBtn.disabled = true;
    submitBtn.innerHTML = "Sending...";

    emailjs.sendForm(
        "service_ale605k",
        "template_o2j3frb",
        this
    )

    .then(() => {

        // Increase count
        emailCount++;

        localStorage.setItem("emailCount", emailCount);

        // Success State
        submitBtn.innerHTML = "✓ Message Sent";

        submitBtn.style.background = "#2ecc71";

        form.reset();

        setTimeout(() => {
            submitBtn.innerHTML = "Send Message →";
            submitBtn.style.background = "";
            submitBtn.disabled = false;
        }, 3000);

    })

    .catch((error) => {

        console.log(error);

        // Error State
        submitBtn.innerHTML = "✕ Failed";

        submitBtn.style.background = "#e74c3c";

        setTimeout(() => {
            submitBtn.innerHTML = "Send Message →";
            submitBtn.style.background = "";
            submitBtn.disabled = false;
        }, 3000);
    });
});

