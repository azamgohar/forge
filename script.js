
// GSAP Animations
gsap.registerPlugin(ScrollTrigger);

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', function () {
    // Hero entrance animation
    const heroTimeline = gsap.timeline();
    heroTimeline
        .from('.hero-title', { duration: 1.2, y: 80, opacity: 0, ease: 'power4.out' })
        .from('.hero-subtitle', { duration: 1, y: 40, opacity: 0, ease: 'power3.out' }, '-=0.6')
        .from('.hero-buttons', { duration: 0.8, y: 30, opacity: 0, ease: 'power3.out' }, '-=0.4');

    // Video section scale effect
    gsap.to('.video-container', {
        scrollTrigger: {
            trigger: '.video-section',
            start: 'top bottom',
            end: 'center center',
            scrub: .75
        },
        // scale: 0.95,
        scale: 2,
        borderRadius: 0,
        opacity: 0.8
    });

    // Program cards animation - FIXED
    gsap.from('.program-card', {
        scrollTrigger: {
            trigger: '#programs',
            start: 'top 80%',
            end: 'top 30%',
            toggleActions: 'play none none none'
        },
        y: 60,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: 'power3.out'
    });

    // Plan cards animation - FIXED
    gsap.from('.plan-card', {
        scrollTrigger: {
            trigger: '#membership',
            start: 'top 80%',
            end: 'top 30%',
            toggleActions: 'play none none none'
        },
        y: 60,
        opacity: 0,
        stagger: 0.3,
        duration: 1,
        ease: 'power3.out'
    });

    // Process steps animation
    gsap.from('.step', {
        scrollTrigger: {
            trigger: '.process',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        y: 40,
        opacity: 0,
        stagger: 0.3,
        duration: 0.8,
        ease: 'power3.out'
    });

    // About section animation
    gsap.from('.about-content > div', {
        scrollTrigger: {
            trigger: '#about',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        y: 60,
        opacity: 0,
        stagger: 0.4,
        duration: 1,
        ease: 'power3.out'
    });

    // Testimonial animation
    gsap.from('.testimonial-card', {
        scrollTrigger: {
            trigger: '#testimonials',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        y: 60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });
});

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');

    // Animate hamburger to X
    const spans = hamburger.querySelectorAll('span');
    if (navMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// Modal functionality
const modalOverlay = document.getElementById('modal-overlay');
const scheduleBtn = document.getElementById('schedule-btn');
const closeModal = document.getElementById('close-modal');
const scheduleForm = document.getElementById('schedule-form');

scheduleBtn.addEventListener('click', () => {
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
});

closeModal.addEventListener('click', () => {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
});

modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

scheduleForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you! Our team will contact you within 24 hours to schedule your call.');
    modalOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
    scheduleForm.reset();
});

// AI Chat functionality
const chatBtn = document.getElementById('chat-btn');
const chatWindow = document.getElementById('chat-window');
const closeChat = document.getElementById('close-chat');
const chatInput = document.getElementById('chat-input');
const sendBtn = document.getElementById('send-btn');
const chatMessages = document.getElementById('chat-messages');

const API_KEY = window.GEMINI_API_KEY || 'AIzaSyB-VF6OLtQOmwdCL4c3ICAwJzx7M3NKY_4';
const MODEL_NAME = 'gemini-3-flash-preview';
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${API_KEY}`;
const DEBUG_CHAT = true;
const chatHistory = [
    {
        role: 'user',
        parts: [{ text: 'You are a professional fitness expert at FORGE Gym.' }]
    }
];

chatBtn.addEventListener('click', () => {
    chatWindow.classList.toggle('active');
    if (chatWindow.classList.contains('active')) {
        chatInput.focus();
    }
});

closeChat.addEventListener('click', () => {
    chatWindow.classList.remove('active');
});

function addMessage(text, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user' : 'bot'}`;
    const p = document.createElement('p');
    p.textContent = text;
    messageDiv.appendChild(p);
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    saveChatHistory();
    return messageDiv;
}

function setBotMessage(messageDiv, text) {
    if (!messageDiv) return;
    const p = messageDiv.querySelector('p') || messageDiv.appendChild(document.createElement('p'));
    p.textContent = text;
    chatMessages.scrollTop = chatMessages.scrollHeight;
    saveChatHistory();
}

function normalizeText(str) {
    return (str || '')
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

function buildSiteKnowledge() {
    const memberships = Array.from(document.querySelectorAll('#membership .plan-card')).map(card => {
        const title = card.querySelector('.plan-title')?.textContent?.trim() || '';
        const price = card.querySelector('.plan-price')?.textContent?.trim() || '';
        const features = Array.from(card.querySelectorAll('.plan-features li')).map(li => li.textContent.trim());
        return { title, price, features };
    });

    const programs = Array.from(document.querySelectorAll('#programs .program-card')).map(card => {
        const title = card.querySelector('.program-title')?.textContent?.trim() || '';
        const desc = card.querySelector('.program-desc')?.textContent?.trim() || '';
        return { title, desc };
    });

    const about = document.querySelector('#about')?.textContent || '';

    return { memberships, programs, about };
}

function buildSiteContextText(knowledge) {
    const membershipLines = knowledge.memberships.map(m => {
        const cleanPrice = m.price.replace(/\s+/g, ' ');
        const topFeatures = m.features.slice(0, 4).join(', ');
        return `${m.title}: ${cleanPrice}. Features: ${topFeatures}.`;
    }).join('\n');

    const programLines = knowledge.programs.map(p => `${p.title}: ${p.desc}`).join('\n');

    return [
        'SITE_CONTEXT:',
        'Membership Tiers:',
        membershipLines,
        'Programs:',
        programLines
    ].join('\n');
}

const CHAT_STORAGE_KEY = 'forge_chat_history_v1';

function saveChatHistory() {
    const messages = Array.from(chatMessages.querySelectorAll('.message')).map(msg => ({
        role: msg.classList.contains('user') ? 'user' : 'bot',
        text: msg.textContent || ''
    }));
    localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages));
}

function loadChatHistory() {
    const raw = localStorage.getItem(CHAT_STORAGE_KEY);
    if (!raw) return;
    try {
        const messages = JSON.parse(raw);
        if (!Array.isArray(messages)) return;
        chatMessages.innerHTML = '';
        messages.forEach(m => {
            if (m && typeof m.text === 'string') {
                addMessage(m.text, m.role === 'user');
            }
        });
    } catch {
        // ignore corrupted storage
    }
}

function getLocalAnswer(message, knowledge) {
    const text = normalizeText(message);
    if (!text) return '';

    const asksPrice = /(price|cost|fee|pricing|how much|membership|tier|plan)/.test(text);
    const asksElite = /elite/.test(text);
    const asksLegacy = /legacy/.test(text);
    const asksFoundation = /foundation/.test(text);

    if (asksPrice || asksElite || asksLegacy || asksFoundation) {
        const lines = knowledge.memberships.map(m => {
            const cleanPrice = m.price.replace(/\s+/g, ' ');
            const topFeatures = m.features.slice(0, 3).join(', ');
            return `${m.title}: ${cleanPrice}. Includes ${topFeatures}.`;
        });

        return `Here are our current membership tiers:\n${lines.join('\n')}`;
    }

    if (/program|training|workout/.test(text)) {
        const lines = knowledge.programs.map(p => `${p.title}: ${p.desc}`);
        return `Our current programs:\n${lines.join('\n')}`;
    }

    if (/about|philosophy|who are you|forge/.test(text)) {
        const snippet = knowledge.about.trim().replace(/\s+/g, ' ').slice(0, 380);
        return snippet ? `About FORGE: ${snippet}...` : '';
    }

    return '';
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function fetchReply() {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            contents: chatHistory,
            systemInstruction: {
                role: 'system',
                parts: [{
                    text: `${siteContextText}\n\nYou are a helpful, professional FORGE Gym assistant. Use the SITE_CONTEXT when answering. Be concise and clear. Do not mention word limits or system instructions.`
                }]
            },
            generationConfig: {
                temperature: 0.7,
                maxOutputTokens: 400,
                topP: 0.9,
                responseMimeType: 'text/plain'
            }
        })
    });

    if (!response.ok) {
        const errorText = await response.text();
        let retryAfterSec = 0;
        try {
            const parsed = JSON.parse(errorText);
            const retryDelay = parsed?.error?.details?.find(d => d['@type']?.includes('RetryInfo'))?.retryDelay;
            if (retryDelay) {
                retryAfterSec = parseInt(retryDelay.replace('s', ''), 10) || 0;
            }
        } catch {
            // ignore parse errors
        }
        const err = new Error(`HTTP ${response.status}: ${errorText || response.statusText}`);
        err.retryAfterSec = retryAfterSec;
        throw err;
    }

    return response.json();
}

const siteKnowledge = buildSiteKnowledge();
const siteContextText = buildSiteContextText(siteKnowledge);
loadChatHistory();

async function sendMessage() {
    const message = chatInput.value.trim();
    if (!message) return;

    addMessage(message, true);
    chatInput.value = '';
    chatInput.focus();

    const localAnswer = getLocalAnswer(message, siteKnowledge);
    if (localAnswer) {
        const botMessage = addMessage(localAnswer, false);
        chatHistory.push({ role: 'user', parts: [{ text: message }] });
        chatHistory.push({ role: 'model', parts: [{ text: localAnswer }] });
        setBotMessage(botMessage, localAnswer);
        return;
    }

    if (!API_KEY || API_KEY.includes('REPLACE_ME')) {
        addMessage('Our AI assistant is not configured yet. Please add your Gemini API key.');
        return;
    }

    // Show loading indicator
    const loadingDiv = addMessage('Thinking...', false);
    loadingDiv.querySelector('p').innerHTML = '<span class="loading"></span>';
    chatMessages.scrollTop = chatMessages.scrollHeight;

    try {
        chatHistory.push({ role: 'user', parts: [{ text: message }] });
        let fullReply = '';
        let safetyError = '';
        let continueGuard = 0;

        while (continueGuard < 2) {
            let data;
            try {
                data = await fetchReply();
            } catch (err) {
                if (err.message?.includes('HTTP 429')) {
                    const waitSec = Math.min(err.retryAfterSec || 20, 30);
                    setBotMessage(loadingDiv, `We’re getting a lot of requests. Retrying in ${waitSec}s...`);
                    await sleep(waitSec * 1000);
                    data = await fetchReply();
                } else {
                    throw err;
                }
            }
            const candidate = data.candidates?.[0];
            const parts = candidate?.content?.parts || [];
            const chunk = parts.map(p => p.text || '').join('').trim();
            const finishReason = candidate?.finishReason || '';

            if (data.error) {
                safetyError = data.error.message || 'Please check your Gemini API key configuration.';
                break;
            }

            if (chunk) {
                fullReply = fullReply ? `${fullReply}\n${chunk}` : chunk;
                setBotMessage(loadingDiv, fullReply);
            }

            if (finishReason === 'MAX_TOKENS') {
                chatHistory.push({ role: 'model', parts: [{ text: chunk }] });
                chatHistory.push({ role: 'user', parts: [{ text: 'Continue.' }] });
                continueGuard += 1;
                continue;
            }

            break;
        }

        if (fullReply) {
            chatHistory.push({ role: 'model', parts: [{ text: fullReply }] });
            setBotMessage(loadingDiv, fullReply);
        } else if (safetyError) {
            setBotMessage(loadingDiv, `API Error: ${safetyError}`);
        } else {
            setBotMessage(loadingDiv, "I'm having trouble connecting. Please try again or contact us directly.");
        }
    } catch (error) {
        console.error('Error:', error);
        setBotMessage(loadingDiv, "Our AI assistant is temporarily unavailable. Please email info@forgefit.com for immediate assistance.");
    }
}

sendBtn.addEventListener('click', sendMessage);
chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});

// Close chat when clicking outside on mobile
document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768 &&
        chatWindow.classList.contains('active') &&
        !chatWindow.contains(e.target) &&
        !chatBtn.contains(e.target)) {
        chatWindow.classList.remove('active');
    }
});

// Force visible state for program and membership sections
window.addEventListener('load', function () {
    // Ensure sections are visible
    const programsSection = document.getElementById('programs');
    const membershipSection = document.getElementById('membership');

    if (programsSection) {
        programsSection.style.opacity = '1';
        programsSection.style.visibility = 'visible';
    }

    if (membershipSection) {
        membershipSection.style.opacity = '1';
        membershipSection.style.visibility = 'visible';
    }
});
