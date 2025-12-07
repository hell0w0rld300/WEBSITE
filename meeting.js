// Kid Connect Meeting Page - with Supabase Backend
// Connect to API server running at http://localhost:3000

const API_URL = 'http://localhost:3000/api';

// Current session user (in a real app, this would come from auth)
const currentUserId = localStorage.getItem('kc_user_id') || 'user_alice';
let currentProfile = null;
let currentUserProfile = null;

// Initialize
async function init() {
  // Load all profiles
  await renderProfiles();
  // Load user's own profile
  await loadUserProfile();
  // Load user's meetings
  await renderMeetings();
}

// ============ PROFILES ============
async function loadUserProfile() {
  try {
    const res = await fetch(`${API_URL}/profiles`);
    const allProfiles = await res.json();
    currentUserProfile = allProfiles.find(p => p.user_id === currentUserId) || allProfiles[0];
  } catch (err) {
    console.error('Failed to load user profile:', err);
  }
}

const profileListEl = document.getElementById('profile-list');
const detailName = document.getElementById('detail-name');
const detailBio = document.getElementById('detail-bio');
const btnSchedule = document.getElementById('btn-schedule');

async function renderProfiles() {
  try {
    const res = await fetch(`${API_URL}/profiles`);
    const profiles = await res.json();
    
    profileListEl.innerHTML = '';
    profiles.forEach(p => {
      const el = document.createElement('div');
      el.className = 'profile card';
      el.tabIndex = 0;
      el.innerHTML = `
        <div class="name">${p.name}</div>
        <div class="meta">${p.country} • ${p.age}</div>
      `;
      el.addEventListener('click', () => viewProfile(p));
      el.addEventListener('keydown', (e) => { if (e.key === 'Enter') viewProfile(p); });
      profileListEl.appendChild(el);
    });
  } catch (err) {
    console.error('Failed to load profiles:', err);
    profileListEl.innerHTML = '<p style="color:red">Error loading profiles. Check API server.</p>';
  }
}

function viewProfile(p) {
  currentProfile = p;
  detailName.textContent = p.name;
  detailBio.innerHTML = `
    <p>${p.bio || 'No bio provided'}</p>
    <p><small>${p.country} • Age ${p.age}</small></p>
  `;
  btnSchedule.disabled = false;
}

// ============ MODAL ============
const modal = document.getElementById('modal');
const modalWith = document.getElementById('modal-with');
const modalClose = document.getElementById('modal-close');
const modalCancel = document.getElementById('modal-cancel');
const meetingForm = document.getElementById('meeting-form');

function openModal() {
  if (!currentProfile) return;
  if (!currentUserProfile) {
    alert('Error: Could not load your profile. Please refresh the page.');
    return;
  }
  modal.setAttribute('aria-hidden', 'false');
  modalWith.textContent = currentProfile.name;
}

function closeModal() {
  modal.setAttribute('aria-hidden', 'true');
}

document.getElementById('btn-schedule').addEventListener('click', openModal);
modalClose.addEventListener('click', closeModal);
modalCancel.addEventListener('click', closeModal);

meetingForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  if (!currentUserProfile) {
    alert('Error: No user profile found.');
    return;
  }

  const platform = document.getElementById('platform').value;
  const code = document.getElementById('meeting-code').value.trim();
  const date = document.getElementById('meeting-date').value;
  const time = document.getElementById('meeting-time').value;
  const note = document.getElementById('meeting-note').value.trim();

  if (!code || !date || !time) {
    alert('Please fill in code, date, and time.');
    return;
  }

  try {
    const scheduledAt = `${date}T${time}:00`;
    const API_URL = 'http://localhost:3000/api';
    
    const res = await fetch(`${API_URL}/meetings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        created_by: currentUserProfile.id,
        with_profile_id: currentProfile.id,
        platform,
        meeting_code: code,
        scheduled_at: scheduledAt,
        note
      })
    });

    if (!res.ok) throw new Error(`API error: ${res.status}`);
    const meeting = await res.json();

    closeModal();
    meetingForm.reset();
    await renderMeetings();

    // Copy join link and show confirmation
    setTimeout(() => {
      const link = makeJoinLink(platform, code);
      if (link) {
        navigator.clipboard?.writeText(link).catch(() => {});
      }
      alert(`✅ Meeting created!\nJoin link: ${link || code}`);
    }, 100);
  } catch (err) {
    console.error('Failed to create meeting:', err);
    alert('Error creating meeting: ' + err.message);
  }
});

function makeJoinLink(platform, code){
  if(!code) return null;
  if(platform==='zoom') return `https://zoom.us/j/${encodeURIComponent(code)}`;
  if(platform==='tencent') return `https://meeting.tencent.com/j/${encodeURIComponent(code)}`;
  return null;
}

// ============ VIEW MEETINGS ============
const meetingsListEl = document.getElementById('meetings-list');

async function renderMeetings() {
  try {
    if (!currentUserProfile) return;

    const API_URL = 'http://localhost:3000/api';
    const res = await fetch(`${API_URL}/meetings?created_by=${currentUserProfile.id}`);
    const meetings = await res.json();

    meetingsListEl.innerHTML = '';
    if (meetings.length === 0) {
      meetingsListEl.textContent = 'No meetings yet.';
      return;
    }

    meetings.slice().reverse().forEach(m => {
      const el = document.createElement('div');
      el.className = 'meeting-item';
      const join = makeJoinLink(m.platform, m.meeting_code) || m.meeting_code;
      const scheduledDate = new Date(m.scheduled_at).toLocaleString();

      el.innerHTML = `
        <div><strong>With:</strong> ${m.with_profile_id} <small>(${m.platform})</small></div>
        <div><strong>When:</strong> ${scheduledDate}</div>
        <div><strong>Code:</strong> ${m.meeting_code}</div>
        <div><small>${m.note || ''}</small></div>
        <div style="margin-top:6px;display:flex;gap:8px">
          <button class="copy-btn" data-link="${join}">Copy Join Link</button>
          <button class="del-btn" data-id="${m.id}">Delete</button>
        </div>
      `;
      meetingsListEl.appendChild(el);
    });

    // Attach handlers
    meetingsListEl.querySelectorAll('.copy-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const link = btn.getAttribute('data-link');
        navigator.clipboard?.writeText(link)
          .then(() => alert('Copied: ' + link))
          .catch(() => { prompt('Copy this link:', link); });
      });
    });

    meetingsListEl.querySelectorAll('.del-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-id');
        if (!confirm('Delete this meeting?')) return;

        try {
          const API_URL = 'http://localhost:3000/api';
          const res = await fetch(`${API_URL}/meetings/${id}`, { method: 'DELETE' });
          if (!res.ok) throw new Error(`API error: ${res.status}`);
          await renderMeetings();
        } catch (err) {
          alert('Error deleting meeting: ' + err.message);
        }
      });
    });
  } catch (err) {
    console.error('Failed to load meetings:', err);
    meetingsListEl.innerHTML = '<p style="color:red">Error loading meetings.</p>';
  }
}

// Start
init();
