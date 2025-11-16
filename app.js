
// Simple front-end interactions and mock AI assistant
document.addEventListener('DOMContentLoaded', function(){
  // Navigation
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.nav-btn').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      showPage(btn.getAttribute('data-target'));
    });
  });
  // init values (mock)
  updateGlucose(98);
});

function showPage(id){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active-page'));
  const el = document.getElementById(id);
  if(el) el.classList.add('active-page');
  window.scrollTo({top:0, behavior:'smooth'});
}

function updateGlucose(value){
  document.getElementById('glucoseValue').innerText = value;
  document.getElementById('patientGlucose').innerText = value + ' mg/dL';
  document.getElementById('patchBattery').innerText = '78%';
  // simple trend logic
  const trendEl = document.getElementById('glucoseTrend');
  if(value < 70) trendEl.innerText = 'Falling';
  else if(value > 180) trendEl.innerText = 'Rising';
  else trendEl.innerText = 'Stable';
}

// Mock view patient
function viewPatient(name){
  alert('Open patient profile: ' + name + ' (demo)');
}

// Mock assistant (local, not real AI)
function askAssistant(){
  const input = document.getElementById('assistantInput').value.trim();
  const reply = document.getElementById('assistantReply');
  if(!input){ reply.innerText = 'Please type a question for the assistant.'; return; }
  // Very simple rule-based replies
  const q = input.toLowerCase();
  if(q.includes('eat') || q.includes('food') || q.includes('meal')){
    reply.innerHTML = '<strong>Suggestion:</strong> Choose low-GI carbs + lean protein. Example: grilled fish, quinoa, salad.';
  } else if(q.includes('exercise') || q.includes('workout')){
    reply.innerHTML = '<strong>Suggestion:</strong> A moderate 20-30 minute walk after a light meal can help lower glucose.';
  } else if(q.includes('low') || q.includes('hypo') || q.includes('feeling')){
    reply.innerHTML = '<strong>Warning:</strong> If glucose is low (<70 mg/dL): take 15-20g fast-acting carbs (juice, glucose gel), re-check in 15 minutes.';
  } else {
    reply.innerHTML = 'Sorry, this is a demo assistant. For personalized medical advice, consult your doctor.';
  }
}

// Contact form mock
function submitContact(e){
  e.preventDefault();
  const name = document.getElementById('cname').value;
  document.getElementById('contactResult').innerText = 'Thank you, ' + name + '. Your message has been submitted (demo).';
  document.getElementById('contactForm').reset();
}

// Login mock
function loginMock(e){
  e.preventDefault();
  const email = document.getElementById('loginEmail').value;
  const role = document.querySelector('input[name="role"]:checked').value;
  document.getElementById('loginResult').innerText = 'Logged in as ' + email + ' (' + role + ') — demo only.';
}

// small demo: update glucose every 10s (mock)
setInterval(() => {
  const v = 80 + Math.floor(Math.random()*80);
  updateGlucose(v);
}, 10000);
