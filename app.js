// Quick Polls - Main Application Logic

// Escape HTML to prevent XSS
function escapeHtml(text) {
  if (!text) return '';
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Get database reference (will be set after Firebase initializes)
let database;

// Wait for database to be available
function getDatabase() {
  if (typeof firebase !== 'undefined' && firebase.database) {
    return firebase.database();
  }
  return null;
}

// Generate a unique teacher ID (stored in localStorage)
function getTeacherId() {
  let teacherId = localStorage.getItem('teacherId');
  if (!teacherId) {
    teacherId = 'teacher_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    localStorage.setItem('teacherId', teacherId);
  }
  return teacherId;
}

// Get teacher ID from URL or generate new one
function getTeacherIdFromURL() {
  const params = new URLSearchParams(window.location.search);
  return params.get('teacher') || getTeacherId();
}

// Create a new poll
function createPoll(type, question, options = null) {
  const teacherId = getTeacherId();
  const pollId = 'poll_' + Date.now();
  
  let pollData = {
    type: type,
    question: question,
    createdAt: Date.now(),
    active: true,
    votes: {}
  };
  
  if (options) {
    pollData.options = options;
  } else if (type === 'pace') {
    pollData.options = ['Too Slow', 'Just Right', 'Too Fast'];
  } else if (type === 'yesno') {
    pollData.options = ['Yes', 'No'];
  }
  
  // Save poll to Firebase
  const db = getDatabase();
  if (!db) {
    alert('Firebase not initialized. Please check your firebase-config.js');
    return pollId;
  }
  
  db.ref(`teachers/${teacherId}/polls/${pollId}`).set(pollData);
  
  // Set as active poll
  db.ref(`teachers/${teacherId}/activePoll`).set(pollId);
  
  return pollId;
}

// Create pace check poll
function createPacePoll() {
  const question = document.getElementById('question').value || 'How is the pace?';
  createPoll('pace', question);
  document.getElementById('question').value = '';
}

// Create yes/no poll
function createYesNoPoll() {
  const question = document.getElementById('question').value || 'Yes or No?';
  createPoll('yesno', question);
  document.getElementById('question').value = '';
}

// Create multiple choice poll
function createMultipleChoicePoll() {
  const question = document.getElementById('question').value;
  const optionsText = document.getElementById('options').value;
  
  if (!question || !optionsText) {
    alert('Please enter both question and options');
    return;
  }
  
  const options = optionsText.split(',').map(opt => opt.trim()).filter(opt => opt.length > 0);
  
  if (options.length < 2) {
    alert('Please enter at least 2 options separated by commas');
    return;
  }
  
  createPoll('multiple', question, options);
  document.getElementById('question').value = '';
  document.getElementById('options').value = '';
}

// Listen for active poll changes and display results
function setupTeacherDashboard() {
  const teacherId = getTeacherId();
  const db = getDatabase();
  
  if (!db) {
    document.getElementById('results').innerHTML = '<p style="color: red;">Error: Firebase not initialized. Please check your firebase-config.js file.</p>';
    return;
  }
  
  // Listen for active poll
  db.ref(`teachers/${teacherId}/activePoll`).on('value', (snapshot) => {
    const activePollId = snapshot.val();
    if (activePollId) {
      // Listen for poll data and votes
      db.ref(`teachers/${teacherId}/polls/${activePollId}`).on('value', (pollSnapshot) => {
        const poll = pollSnapshot.val();
        if (poll) {
          displayResults(poll);
        }
      });
    } else {
      document.getElementById('results').innerHTML = '<p>No active poll. Create one to see results.</p>';
    }
  });
  
  // Display shareable link - ensure DOM is ready
  function setShareableLink() {
    const shareLinkElement = document.getElementById('shareLink');
    if (!shareLinkElement) {
      // Retry if element not found yet
      setTimeout(setShareableLink, 50);
      return;
    }
    
    // Build shareable link - more robust path handling
    let shareableLink;
    const baseUrl = window.location.origin;
    const currentPath = window.location.pathname;
    
    // Try to replace teacher.html with student.html
    if (currentPath.includes('teacher.html')) {
      shareableLink = baseUrl + currentPath.replace('teacher.html', 'student.html') + '?teacher=' + teacherId;
    } else if (currentPath.endsWith('/')) {
      // If path ends with /, append student.html
      shareableLink = baseUrl + currentPath + 'student.html?teacher=' + teacherId;
    } else {
      // Fallback: just use student.html in same directory
      const pathDir = currentPath.substring(0, currentPath.lastIndexOf('/') + 1);
      shareableLink = baseUrl + pathDir + 'student.html?teacher=' + teacherId;
    }
    
    // Ensure we have a valid link
    if (!shareableLink || shareableLink === baseUrl + '?teacher=' + teacherId) {
      shareableLink = baseUrl + '/student.html?teacher=' + teacherId;
    }
    
    shareLinkElement.value = shareableLink;
    
    // Generate QR code
    const qrDiv = document.getElementById('qrCode');
    if (qrDiv) {
      generateQRCode(shareableLink);
    }
  }
  
  // Try to set link immediately, or wait for DOM
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setShareableLink);
  } else {
    // Use setTimeout to ensure DOM is fully rendered
    setTimeout(setShareableLink, 0);
  }
}

// Display poll results
function displayResults(poll) {
  const resultsDiv = document.getElementById('results');
  const votes = poll.votes || {};
  
  // Count votes
  const voteCounts = {};
  poll.options.forEach(option => {
    voteCounts[option] = 0;
  });
  
  Object.values(votes).forEach(vote => {
    if (voteCounts[vote] !== undefined) {
      voteCounts[vote]++;
    }
  });
  
  const totalVotes = Object.values(voteCounts).reduce((sum, count) => sum + count, 0);
  
  // Escape poll question for display
  const question = escapeHtml(poll.question);
  let html = `<div class="poll-results">`;
  html += `<h3>${question}</h3>`;
  html += `<p class="vote-count">Total Votes: ${totalVotes}</p>`;
  html += `<div class="results-list">`;
  
  poll.options.forEach(option => {
    const count = voteCounts[option] || 0;
    const percentage = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;
    // Escape option text
    const escapedOption = escapeHtml(option);
    html += `
      <div class="result-item">
        <div class="result-label">
          <span>${escapedOption}</span>
          <span class="result-numbers">${count} (${percentage}%)</span>
        </div>
        <div class="result-bar">
          <div class="result-fill" style="width: ${percentage}%"></div>
        </div>
      </div>
    `;
  });
  
  html += `</div></div>`;
  resultsDiv.innerHTML = html;
}

// Generate QR code
function generateQRCode(text) {
  const qrDiv = document.getElementById('qrCode');
  // Using a simple QR code API (you can replace with a library if needed)
  qrDiv.innerHTML = `<img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(text)}" alt="QR Code" />`;
}

// Copy shareable link
function copyLink() {
  const linkInput = document.getElementById('shareLink');
  linkInput.select();
  linkInput.setSelectionRange(0, 99999); // For mobile devices
  
  try {
    document.execCommand('copy');
    // Modern clipboard API
    if (navigator.clipboard) {
      navigator.clipboard.writeText(linkInput.value);
    }
    alert('Link copied to clipboard!');
  } catch (err) {
    // Fallback: select text for manual copy
    linkInput.focus();
    alert('Please copy the link manually (Ctrl+C or Cmd+C)');
  }
}

// End current poll
function endPoll() {
  const teacherId = getTeacherId();
  const db = getDatabase();
  if (db) {
    db.ref(`teachers/${teacherId}/activePoll`).set(null);
  }
}

// Student voting functions
function setupStudentInterface() {
  const params = new URLSearchParams(window.location.search);
  const teacherId = params.get('teacher');
  
  if (!teacherId) {
    document.getElementById('studentContent').innerHTML = '<p>Invalid link. Please check your teacher\'s link.</p>';
    return;
  }
  
  const db = getDatabase();
  if (!db) {
    document.getElementById('studentContent').innerHTML = '<p style="color: red;">Error: Firebase not initialized. Please check your firebase-config.js file.</p>';
    return;
  }
  
  // Listen for active poll
  db.ref(`teachers/${teacherId}/activePoll`).on('value', (snapshot) => {
    const activePollId = snapshot.val();
    if (activePollId) {
      db.ref(`teachers/${teacherId}/polls/${activePollId}`).on('value', (pollSnapshot) => {
        const poll = pollSnapshot.val();
        if (poll && poll.active) {
          displayPoll(poll, teacherId, activePollId);
        } else {
          document.getElementById('studentContent').innerHTML = '<p>No active poll. Waiting for teacher to start one...</p>';
        }
      });
    } else {
      document.getElementById('studentContent').innerHTML = '<p>No active poll. Waiting for teacher to start one...</p>';
    }
  });
}

// Display poll for students
function displayPoll(poll, teacherId, pollId) {
  const studentContent = document.getElementById('studentContent');
  
  // Escape poll question
  const question = escapeHtml(poll.question);
  let html = `<div class="poll-question">${question}</div>`;
  html += `<div class="poll-options">`;
  
  poll.options.forEach((option, index) => {
    // Escape option text and use data attributes for safer handling
    const escapedOption = escapeHtml(option);
    html += `<button class="vote-button" data-teacher="${escapeHtml(teacherId)}" data-poll="${escapeHtml(pollId)}" data-option="${escapedOption}">${escapedOption}</button>`;
  });
  
  html += `</div>`;
  studentContent.innerHTML = html;
  
  // Attach event listeners to buttons (safer than inline onclick)
  const buttons = studentContent.querySelectorAll('.vote-button');
  buttons.forEach(button => {
    button.addEventListener('click', function() {
      const teacher = this.getAttribute('data-teacher');
      const poll = this.getAttribute('data-poll');
      const option = this.getAttribute('data-option');
      submitVote(teacher, poll, option);
    });
  });
}

// Submit vote
function submitVote(teacherId, pollId, option) {
  const db = getDatabase();
  if (!db) {
    alert('Error: Unable to submit vote. Firebase not initialized.');
    return;
  }
  
  // Generate anonymous vote ID
  const voteId = 'vote_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  
  // Save vote
  db.ref(`teachers/${teacherId}/polls/${pollId}/votes/${voteId}`).set(option);
  
  // Show confirmation (escape option text)
  const escapedOption = escapeHtml(option);
  document.getElementById('studentContent').innerHTML = `
    <div class="vote-confirmation">
      <h2>Vote Submitted</h2>
      <p>You voted: <strong>${escapedOption}</strong></p>
      <p class="waiting-text">Waiting for next poll...</p>
    </div>
  `;
}

// Initialize based on page
function initializeApp() {
  // Wait for DOM and Firebase to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', checkAndInitialize);
  } else {
    checkAndInitialize();
  }
}

function checkAndInitialize() {
  // Check if Firebase is loaded and initialized
  if (typeof firebase === 'undefined') {
    // Wait a bit and try again (max 50 attempts = 5 seconds)
    if (typeof checkAndInitialize.attempts === 'undefined') {
      checkAndInitialize.attempts = 0;
    }
    checkAndInitialize.attempts++;
    
    if (checkAndInitialize.attempts < 50) {
      setTimeout(checkAndInitialize, 100);
    } else {
      console.error('Firebase not loaded. Please refresh the page.');
      const errorMsg = '<p style="color: red; padding: 20px; text-align: center;">Error: Firebase failed to load. Please check your internet connection and refresh the page.</p>';
      if (document.getElementById('results')) {
        document.getElementById('results').innerHTML = errorMsg;
      }
      if (document.getElementById('studentContent')) {
        document.getElementById('studentContent').innerHTML = errorMsg;
      }
    }
    return;
  }
  
  // Check if Firebase is initialized (has at least one app)
  if (!firebase.apps || firebase.apps.length === 0) {
    // Wait a bit more for initialization
    setTimeout(checkAndInitialize, 100);
    return;
  }
  
  // Firebase is ready, proceed with setup
  if (window.location.pathname.includes('teacher.html') || window.location.pathname.endsWith('teacher.html')) {
    setupTeacherDashboard();
  } else if (window.location.pathname.includes('student.html') || window.location.pathname.endsWith('student.html')) {
    setupStudentInterface();
  }
}

// Start initialization
initializeApp();

