// ============================================================================
// 💾 EchoSphere State & Mock Database Management
// ============================================================================

// Database structures keys in localStorage
const STORAGE_KEYS = {
  EVENTS: 'echosphere_events',
  FEEDBACKS: 'echosphere_feedbacks',
  REPLIES: 'echosphere_replies'
};

// Customer accounts lookup
const CUSTOMERS = {
  'customer-alice': { id: 'cust-alice', name: 'Alice Smith', avatar: 'AS' },
  'customer-bob': { id: 'cust-bob', name: 'Bob Johnson', avatar: 'BJ' },
  'customer-charlie': { id: 'cust-charlie', name: 'Charlie Davis', avatar: 'CD' }
};

// Application Global State
const state = {
  currentRole: 'admin', // admin, customer-alice, customer-bob, customer-charlie
  currentCustomer: null, // set when currentRole starts with "customer"
  selectedEventId: null, // used in Customer View
  selectedRating: 0, // rating selector state in Customer Feedback Form
  
  // Data lists loaded from localStorage
  events: [],
  feedbacks: [],
  replies: []
};

// Pre-populate database with realistic learning data if empty
function initializeMockDatabase() {
  const storedEvents = localStorage.getItem(STORAGE_KEYS.EVENTS);
  const storedFeedbacks = localStorage.getItem(STORAGE_KEYS.FEEDBACKS);
  const storedReplies = localStorage.getItem(STORAGE_KEYS.REPLIES);

  // 1. Initial Events
  if (!storedEvents) {
    const defaultEvents = [
      {
        id: 'event-1',
        title: 'Generative AI & Agentic Workflows Summit',
        description: 'Explore the cutting edge of AI agents, automated coding pipelines, and model optimizations. Key speakers from DeepMind, OpenAI, and Anthropic.',
        date: '2026-07-10',
        status: 'active'
      },
      {
        id: 'event-2',
        title: 'Modern UI/UX Glassmorphism Lab',
        description: 'An interactive hands-on workshop focused on CSS variables, custom typography, backdrop-filters, design systems, and delightful animations.',
        date: '2026-07-14',
        status: 'active'
      },
      {
        id: 'event-3',
        title: 'EchoSphere Q3 Product Showcase',
        description: 'Exclusive keynote detailing the next generation of feedback analytics, user sentiment insights, and custom workspace integrations.',
        date: '2026-07-28',
        status: 'active'
      }
    ];
    localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(defaultEvents));
    state.events = defaultEvents;
  } else {
    state.events = JSON.parse(storedEvents);
  }

  // 2. Initial Feedbacks
  if (!storedFeedbacks) {
    const defaultFeedbacks = [
      {
        id: 'fb-1',
        eventId: 'event-1',
        customerName: 'Alice Smith',
        customerId: 'cust-alice',
        rating: 5,
        comment: 'The agentic workflow session was absolutely mind-blowing. The concept of autonomous subagents working on parallel workspace branches was explained perfectly! Can we get sandbox CLI access?',
        timestamp: new Date(Date.now() - 3600000 * 24).toISOString(), // 24 hours ago
        isPublic: false
      },
      {
        id: 'fb-2',
        eventId: 'event-1',
        customerName: 'Bob Johnson',
        customerId: 'cust-bob',
        rating: 4,
        comment: 'Great speaker line-up! The live demos were outstanding. Deducted 1 star because the venue was freezing cold, but the snacks and learning materials made up for it.',
        timestamp: new Date(Date.now() - 3600000 * 18).toISOString(), // 18 hours ago
        isPublic: true
      },
      {
        id: 'fb-3',
        eventId: 'event-2',
        customerName: 'Charlie Davis',
        customerId: 'cust-charlie',
        rating: 5,
        comment: 'Sensational design lab! The breakdown of CSS variables, linear-gradient overlays, and subtle blur effects is going to change how I design customer dashboards immediately.',
        timestamp: new Date(Date.now() - 3600000 * 4).toISOString(), // 4 hours ago
        isPublic: true
      },
      {
        id: 'fb-4',
        eventId: 'event-2',
        customerName: 'Alice Smith',
        customerId: 'cust-alice',
        rating: 3,
        comment: 'The class contents are extremely rich and the visuals look great. However, the step-by-step coding on grid layouts felt a bit rushed. More exercises would be perfect!',
        timestamp: new Date(Date.now() - 3600000 * 2).toISOString(), // 2 hours ago
        isPublic: false
      }
    ];
    localStorage.setItem(STORAGE_KEYS.FEEDBACKS, JSON.stringify(defaultFeedbacks));
    state.feedbacks = defaultFeedbacks;
  } else {
    state.feedbacks = JSON.parse(storedFeedbacks);
  }

  // 3. Initial Replies
  if (!storedReplies) {
    const defaultReplies = [
      {
        id: 'rep-1',
        feedbackId: 'fb-1',
        customerId: 'cust-alice',
        message: 'Hi Alice! Glad you enjoyed the agentic session. We are emailing sandbox credentials and CLI access details to all registered attendees this Friday. Keep an eye out!',
        timestamp: new Date(Date.now() - 3600000 * 20).toISOString() // 20 hours ago
      }
    ];
    localStorage.setItem(STORAGE_KEYS.REPLIES, JSON.stringify(defaultReplies));
    state.replies = defaultReplies;
  } else {
    state.replies = JSON.parse(storedReplies);
  }
}

// Write arrays back to localStorage
function saveState(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

// Helper to format timestamps to readable format
function formatDateTime(isoString) {
  const date = new Date(isoString);
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

// Generate stars HTML based on rating count
function renderStarsHTML(rating) {
  let stars = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= rating) {
      stars += '<span class="star-filled">★</span>';
    } else {
      stars += '<span>★</span>';
    }
  }
  return `<div class="rating-display">${stars}</div>`;
}

// ============================================================================
// 🔔 Toast Notification System
// ============================================================================
function showToast(message, type = 'success') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  const icon = type === 'success' 
    ? `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`
    : `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`;
    
  toast.innerHTML = `${icon} <span>${message}</span>`;
  container.appendChild(toast);

  // Animate slide-out after 3 seconds
  setTimeout(() => {
    toast.classList.add('fade-out');
    toast.addEventListener('animationend', () => {
      toast.remove();
    });
  }, 3500);
}

// ============================================================================
// 👑 ADMIN WORKSPACE RENDERING
// ============================================================================

function renderAdminDashboard() {
  // Update stats
  const totalEvents = state.events.length;
  const totalFeedbacks = state.feedbacks.length;
  const totalReplies = state.replies.length;
  const totalPublic = state.feedbacks.filter(f => f.isPublic).length;

  document.getElementById('statEventsCount').textContent = totalEvents;
  document.getElementById('statFeedbackCount').textContent = totalFeedbacks;
  document.getElementById('statRepliesCount').textContent = totalReplies;
  document.getElementById('statPublicCount').textContent = totalPublic;

  // Render Event Filter selector
  const eventFilterSelect = document.getElementById('adminFilterEvent');
  const previousValue = eventFilterSelect.value;
  eventFilterSelect.innerHTML = '<option value="all">All Events</option>';
  state.events.forEach(ev => {
    const opt = document.createElement('option');
    opt.value = ev.id;
    opt.textContent = ev.title;
    eventFilterSelect.appendChild(opt);
  });
  // Restore selected filter if it still exists
  if (state.events.some(ev => ev.id === previousValue)) {
    eventFilterSelect.value = previousValue;
  }

  // Render Events List in sidebar
  const adminEventsList = document.getElementById('adminEventsList');
  if (state.events.length === 0) {
    adminEventsList.innerHTML = `
      <div class="empty-state">
        <p style="font-size: 0.85rem;">No events created yet.</p>
      </div>`;
  } else {
    adminEventsList.innerHTML = state.events.map(ev => {
      const count = state.feedbacks.filter(f => f.eventId === ev.id).length;
      return `
        <div class="glass-panel list-item">
          <div class="list-item-header">
            <span class="list-item-title">${ev.title}</span>
            <span class="badge badge-info">${count} feedbacks</span>
          </div>
          <div class="list-item-body" style="font-size: 0.8rem; opacity: 0.85;">
            ${ev.description}
          </div>
          <div class="list-item-meta">
            <span>📅 ${ev.date}</span>
          </div>
        </div>
      `;
    }).join('');
  }

  // Render Feedbacks Feed
  renderAdminFeedbackFeed();
}

function renderAdminFeedbackFeed() {
  const selectedEvent = document.getElementById('adminFilterEvent').value;
  const searchQuery = document.getElementById('adminSearchCustomer').value.toLowerCase().trim();
  const feedbackFeed = document.getElementById('adminFeedbackFeed');

  // Filter feedbacks
  let filtered = state.feedbacks;
  if (selectedEvent !== 'all') {
    filtered = filtered.filter(f => f.eventId === selectedEvent);
  }
  if (searchQuery) {
    filtered = filtered.filter(f => f.customerName.toLowerCase().includes(searchQuery));
  }

  // Sort feedbacks: most recent first
  filtered.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

  if (filtered.length === 0) {
    feedbackFeed.innerHTML = `
      <div class="empty-state">
        <span class="empty-state-icon">💬</span>
        <h3>No Feedbacks Found</h3>
        <p>Try adjusting your search queries or selecting another event filter.</p>
      </div>`;
    return;
  }

  feedbackFeed.innerHTML = filtered.map(fb => {
    const eventObj = state.events.find(e => e.id === fb.eventId);
    const eventTitle = eventObj ? eventObj.title : 'Unknown Event';
    
    // Find replies associated with this feedback
    const fbReplies = state.replies.filter(r => r.feedbackId === fb.id);
    
    // Build replies HTML
    const repliesHTML = fbReplies.map(rep => `
      <div class="reply-container">
        <div class="reply-header">
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
          <span>Admin Reply (Private to Customer)</span>
          <span style="font-weight: normal; color: var(--text-muted); font-size: 0.75rem;">• ${formatDateTime(rep.timestamp)}</span>
        </div>
        <div class="reply-content">${rep.message}</div>
      </div>
    `).join('');

    // Toggle Public badge details
    const publicBadge = fb.isPublic 
      ? `<span class="badge badge-info">📢 Public</span>`
      : `<span class="badge badge-admin">🔒 Private (Admin Only)</span>`;

    const publishBtnText = fb.isPublic ? 'Unpublish Publicly' : 'Publish Publicly';
    const publishBtnClass = fb.isPublic ? 'btn-outline' : 'btn-secondary';

    return `
      <div class="glass-panel list-item feedback-card animate-fade-in" id="card-${fb.id}">
        <div class="list-item-header">
          <div class="feedback-sender-info">
            <div class="avatar">${fb.customerName.split(' ').map(n=>n[0]).join('')}</div>
            <div>
              <div style="font-weight: 600;">${fb.customerName}</div>
              <div style="font-size: 0.75rem; color: var(--text-muted);">${eventTitle}</div>
            </div>
          </div>
          <div class="d-flex gap-sm align-center">
            ${publicBadge}
            ${renderStarsHTML(fb.rating)}
          </div>
        </div>
        
        <div class="list-item-body mt-md" style="font-size: 0.92rem;">
          "${fb.comment}"
        </div>
        
        <!-- Render existing replies -->
        <div class="replies-section">
          ${repliesHTML}
        </div>
        
        <!-- Admin Actions Footer -->
        <div class="feedback-actions">
          <button class="btn btn-sm btn-outline btn-reply-toggle" data-fb-id="${fb.id}">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            Write Reply
          </button>
          
          <button class="btn btn-sm ${publishBtnClass} btn-publish-toggle" data-fb-id="${fb.id}">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
            ${publishBtnText}
          </button>
        </div>

        <!-- Hidden Reply Form, toggled when clicking Write Reply -->
        <div class="reply-input-box" id="reply-box-${fb.id}" style="display: none;">
          <textarea id="reply-text-${fb.id}" class="input-control" placeholder="Write a message to send directly to this customer..." required></textarea>
          <div class="d-flex gap-sm justify-end">
            <button class="btn btn-sm btn-outline btn-cancel-reply" data-fb-id="${fb.id}">Cancel</button>
            <button class="btn btn-sm btn-primary btn-submit-reply" data-fb-id="${fb.id}">Send Private Reply</button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  // Attach dynamic event listeners inside feed
  attachFeedActionListeners();
}

function attachFeedActionListeners() {
  // 1. Toggle Reply Input box
  document.querySelectorAll('.btn-reply-toggle').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const fbId = e.currentTarget.dataset.fbId;
      const box = document.getElementById(`reply-box-${fbId}`);
      box.style.display = box.style.display === 'none' ? 'flex' : 'none';
      if (box.style.display === 'flex') {
        document.getElementById(`reply-text-${fbId}`).focus();
      }
    });
  });

  // Cancel reply
  document.querySelectorAll('.btn-cancel-reply').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const fbId = e.currentTarget.dataset.fbId;
      const box = document.getElementById(`reply-box-${fbId}`);
      box.style.display = 'none';
      document.getElementById(`reply-text-${fbId}`).value = '';
    });
  });

  // 2. Submit Reply
  document.querySelectorAll('.btn-submit-reply').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const fbId = e.currentTarget.dataset.fbId;
      const message = document.getElementById(`reply-text-${fbId}`).value.trim();
      
      if (!message) {
        showToast('Please type a message before replying.', 'info');
        return;
      }

      // Find feedback to retrieve customer details
      const fb = state.feedbacks.find(f => f.id === fbId);
      if (!fb) return;

      const newReply = {
        id: 'rep-' + Date.now(),
        feedbackId: fb.id,
        customerId: fb.customerId,
        message: message,
        timestamp: new Date().toISOString()
      };

      state.replies.push(newReply);
      saveState(STORAGE_KEYS.REPLIES, state.replies);

      showToast(`Reply sent to ${fb.customerName}!`);
      
      // Update statistics and re-render admin dashboard
      renderAdminDashboard();
    });
  });

  // 3. Publish / Unpublish Toggle
  document.querySelectorAll('.btn-publish-toggle').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const fbId = e.currentTarget.dataset.fbId;
      const fb = state.feedbacks.find(f => f.id === fbId);
      if (!fb) return;

      fb.isPublic = !fb.isPublic;
      saveState(STORAGE_KEYS.FEEDBACKS, state.feedbacks);

      if (fb.isPublic) {
        showToast('Feedback is now published. Customers can view it on the public wall.');
      } else {
        showToast('Feedback is now marked private. Removed from the public wall.', 'info');
      }

      renderAdminDashboard();
    });
  });
}

// ============================================================================
// 👤 CUSTOMER WORKSPACE RENDERING
// ============================================================================

function renderCustomerDashboard() {
  const eventSlider = document.getElementById('customerEventsSlider');
  
  if (state.events.length === 0) {
    eventSlider.innerHTML = `<div class="empty-state"><p>No events available yet.</p></div>`;
    document.getElementById('customerReviewWorkspace').style.display = 'none';
    document.getElementById('customerNoSelectionPlaceholder').style.display = 'flex';
    return;
  }

  // Render Horizontal Event Cards Slider
  eventSlider.innerHTML = state.events.map(ev => {
    const isSelected = state.selectedEventId === ev.id ? 'selected' : '';
    const dateFormatted = new Date(ev.date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });

    return `
      <div class="glass-panel event-card-select ${isSelected}" data-event-id="${ev.id}">
        <h4 style="margin-bottom: 0.35rem; font-size: 0.95rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${ev.title}</h4>
        <p style="font-size: 0.75rem; color: var(--text-muted); line-height: 1.4; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; margin-bottom: 0.75rem;">${ev.description}</p>
        <div class="flex-between" style="font-size: 0.7rem; color: var(--text-muted);">
          <span>📅 ${dateFormatted}</span>
          <span class="badge badge-customer" style="font-size: 0.65rem;">Submit Review</span>
        </div>
      </div>
    `;
  }).join('');

  // Attach clicks to event cards
  document.querySelectorAll('.event-card-select').forEach(card => {
    card.addEventListener('click', (e) => {
      state.selectedEventId = e.currentTarget.dataset.eventId;
      renderCustomerDashboard();
    });
  });

  // Render event review workspace if an event is selected
  const workspace = document.getElementById('customerReviewWorkspace');
  const placeholder = document.getElementById('customerNoSelectionPlaceholder');

  if (state.selectedEventId) {
    workspace.style.display = 'grid';
    placeholder.style.display = 'none';
    
    // Get Selected Event Details
    const currentEvent = state.events.find(e => e.id === state.selectedEventId);
    document.getElementById('formSelectedEventTitle').textContent = currentEvent.title;
    document.getElementById('formSelectedEventDesc').textContent = currentEvent.description;

    // Render active tabs contents
    renderCustomerTabs();
  } else {
    workspace.style.display = 'none';
    placeholder.style.display = 'flex';
  }
}

function renderCustomerTabs() {
  const publicContent = document.getElementById('tabPublicContent');
  const privateContent = document.getElementById('tabPrivateContent');
  
  const publicList = document.getElementById('customerPublicReviewsList');
  const privateList = document.getElementById('customerPrivateReviewsList');

  // Clear listing views
  publicList.innerHTML = '';
  privateList.innerHTML = '';

  const activeEventId = state.selectedEventId;
  const currentCustomerId = state.currentCustomer.id;

  // 1. Render Public Feedbacks (Feedbacks on this event, where isPublic = true)
  const publicFeedbacks = state.feedbacks.filter(f => f.eventId === activeEventId && f.isPublic);
  // Sort most recent first
  publicFeedbacks.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

  if (publicFeedbacks.length === 0) {
    publicList.innerHTML = `
      <div class="empty-state" style="padding: 2rem 1rem;">
        <span class="empty-state-icon">📢</span>
        <p style="font-size: 0.85rem;">No reviews have been published for this event yet.</p>
      </div>`;
  } else {
    publicList.innerHTML = publicFeedbacks.map(fb => `
      <div class="glass-panel list-item animate-fade-in">
        <div class="list-item-header">
          <div class="feedback-sender-info">
            <div class="avatar customer-avatar">${fb.customerName.split(' ').map(n=>n[0]).join('')}</div>
            <div>
              <div style="font-weight: 600; font-size: 0.85rem;">${fb.customerName}</div>
              <span class="badge badge-info" style="font-size: 0.6rem; padding: 0.1rem 0.4rem;">Published Review</span>
            </div>
          </div>
          ${renderStarsHTML(fb.rating)}
        </div>
        <div class="list-item-body" style="font-size: 0.85rem; font-style: italic;">
          "${fb.comment}"
        </div>
        <div class="list-item-meta">
          <span>📅 ${formatDateTime(fb.timestamp)}</span>
        </div>
      </div>
    `).join('');
  }

  // 2. Render Private Feedbacks (Feedbacks on this event submitted by THIS customer, with replies)
  const myFeedbacks = state.feedbacks.filter(f => f.eventId === activeEventId && f.customerId === currentCustomerId);
  myFeedbacks.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

  if (myFeedbacks.length === 0) {
    privateList.innerHTML = `
      <div class="empty-state" style="padding: 2rem 1rem;">
        <span class="empty-state-icon">📥</span>
        <p style="font-size: 0.85rem;">You haven't submitted any feedback for this event yet.</p>
      </div>`;
  } else {
    privateList.innerHTML = myFeedbacks.map(fb => {
      // Find replies to this feedback
      const fbReplies = state.replies.filter(r => r.feedbackId === fb.id);
      
      const repliesHTML = fbReplies.map(rep => `
        <div class="reply-container" style="border-left-color: var(--accent-teal);">
          <div class="reply-header" style="color: var(--accent-teal);">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
            <span>Message from Organizer</span>
            <span style="font-weight: normal; color: var(--text-muted); font-size: 0.75rem;">• ${formatDateTime(rep.timestamp)}</span>
          </div>
          <div class="reply-content" style="background: rgba(16, 185, 129, 0.03);">${rep.message}</div>
        </div>
      `).join('');

      const visibilityBadge = fb.isPublic 
        ? `<span class="badge badge-info" style="font-size: 0.6rem;">📢 Published Publicly</span>`
        : `<span class="badge badge-amber" style="font-size: 0.6rem;">🔒 Under Review (Only Admin & You)</span>`;

      return `
        <div class="glass-panel list-item animate-fade-in">
          <div class="list-item-header">
            <div class="d-flex align-center gap-sm">
              <span style="font-weight:600; font-size:0.85rem;">My Feedback</span>
              ${visibilityBadge}
            </div>
            ${renderStarsHTML(fb.rating)}
          </div>
          <div class="list-item-body" style="font-size: 0.85rem;">
            "${fb.comment}"
          </div>
          
          <!-- Render replies -->
          <div class="replies-section">
            ${repliesHTML}
          </div>
          
          <div class="list-item-meta">
            <span>📅 ${formatDateTime(fb.timestamp)}</span>
          </div>
        </div>
      `;
    }).join('');
  }
}

// Update star rating visuals when clicking stars in the customer feedback editor
function updateRatingInputVisuals(rating) {
  state.selectedRating = rating;
  const stars = document.querySelectorAll('#feedbackRatingInput .star-btn');
  stars.forEach(btn => {
    const val = parseInt(btn.dataset.value);
    if (val <= rating) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

// ============================================================================
// 🔄 Core View Control & Navigation
// ============================================================================

function switchRole(roleName) {
  state.currentRole = roleName;
  
  // Update Navbar Button Visual Active classes
  document.querySelectorAll('.role-btn[data-role]').forEach(btn => {
    if (btn.dataset.role === roleName) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  const adminView = document.getElementById('adminView');
  const customerView = document.getElementById('customerView');

  if (roleName === 'admin') {
    // Enable Admin layouts
    state.currentCustomer = null;
    adminView.classList.add('active');
    customerView.classList.remove('active');
    
    // Refresh admin data lists
    renderAdminDashboard();
  } else {
    // Enable Customer Layouts
    state.currentCustomer = CUSTOMERS[roleName];
    
    // Set custom visual styles based on customer selection
    customerView.classList.add('active');
    adminView.classList.remove('active');
    
    // Reset selection and form rating
    state.selectedEventId = state.events.length > 0 ? state.events[0].id : null;
    updateRatingInputVisuals(0);
    
    // Reset forms
    document.getElementById('submitFeedbackForm').reset();

    // Render customer page
    renderCustomerDashboard();
    
    showToast(`Logged in as Customer: ${state.currentCustomer.name}`, 'info');
  }
}

// Setup Action tab toggles on Customer Workspace
function setupCustomerTabToggles() {
  const btnPublic = document.getElementById('tabPublic');
  const btnPrivate = document.getElementById('tabPrivate');

  const contentPublic = document.getElementById('tabPublicContent');
  const contentPrivate = document.getElementById('tabPrivateContent');

  btnPublic.addEventListener('click', () => {
    btnPublic.classList.add('active');
    btnPrivate.classList.remove('active');
    contentPublic.style.display = 'block';
    contentPrivate.style.display = 'none';
  });

  btnPrivate.addEventListener('click', () => {
    btnPrivate.classList.add('active');
    btnPublic.classList.remove('active');
    contentPrivate.style.display = 'block';
    contentPublic.style.display = 'none';
  });
}

// ============================================================================
// 📥 Form Submission Handlers
// ============================================================================

// Handle Admin Creating New Event
document.getElementById('createEventForm').addEventListener('submit', (e) => {
  e.preventDefault();
  
  const title = document.getElementById('eventTitle').value.trim();
  const description = document.getElementById('eventDescription').value.trim();
  const date = document.getElementById('eventDate').value;

  if (!title || !description || !date) {
    showToast('All fields are required to create an event.', 'info');
    return;
  }

  const newEvent = {
    id: 'event-' + Date.now(),
    title: title,
    description: description,
    date: date,
    status: 'active'
  };

  // Push to states and database
  state.events.push(newEvent);
  saveState(STORAGE_KEYS.EVENTS, state.events);

  // Clear Form
  e.target.reset();

  // Show Success feedback
  showToast(`Event "${title}" created successfully!`);

  // Refresh admin workspace
  renderAdminDashboard();
});

// Handle Customer Submitting Feedback
document.getElementById('submitFeedbackForm').addEventListener('submit', (e) => {
  e.preventDefault();

  if (!state.selectedEventId) {
    showToast('No active event selected to submit feedback.', 'info');
    return;
  }

  const rating = state.selectedRating;
  const comment = document.getElementById('feedbackComment').value.trim();

  if (rating === 0) {
    showToast('Please select a star rating between 1 and 5.', 'info');
    return;
  }

  if (!comment) {
    showToast('Please write a feedback comment.', 'info');
    return;
  }

  const newFeedback = {
    id: 'fb-' + Date.now(),
    eventId: state.selectedEventId,
    customerName: state.currentCustomer.name,
    customerId: state.currentCustomer.id,
    rating: rating,
    comment: comment,
    timestamp: new Date().toISOString(),
    isPublic: false // default private, admin publishes manually
  };

  // Save to list & Storage
  state.feedbacks.push(newFeedback);
  saveState(STORAGE_KEYS.FEEDBACKS, state.feedbacks);

  // Reset form rating and content
  e.target.reset();
  updateRatingInputVisuals(0);

  showToast('Feedback submitted! Sent privately to Event Organizers.');

  // Refresh active tab views
  renderCustomerDashboard();
});

// Handle Search and Filters in Admin Feed
document.getElementById('adminFilterEvent').addEventListener('change', renderAdminFeedbackFeed);
document.getElementById('adminSearchCustomer').addEventListener('input', renderAdminFeedbackFeed);

// ============================================================================
// 🚀 Application Initial Setup
// ============================================================================
document.addEventListener('DOMContentLoaded', () => {
  // Load database structures
  initializeMockDatabase();

  // Set today as default date in Event Creator
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('eventDate').value = today;

  // Set role switcher button hooks
  document.querySelectorAll('.role-switcher-container .role-btn[data-role]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      switchRole(e.currentTarget.dataset.role);
    });
  });

  // Setup stars selection handlers inside customer form
  document.querySelectorAll('#feedbackRatingInput .star-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const val = parseInt(e.target.dataset.value);
      updateRatingInputVisuals(val);
    });
  });

  // Hook up customer workspace lists toggles
  setupCustomerTabToggles();

  // Start with Admin dashboard selected
  switchRole('admin');
});
