// Store API key in localStorage
const API_KEY_STORAGE_KEY = 'gemini_api_key';

// Get saved API key or prompt user
function getApiKey() {
    return localStorage.getItem(API_KEY_STORAGE_KEY) || '';
}

function saveApiKey(key) {
    localStorage.setItem(API_KEY_STORAGE_KEY, key);
}

// Initialize UI
document.addEventListener('DOMContentLoaded', () => {
    const apiKeyInput = document.getElementById('api-key-input');
    const saveKeyBtn = document.getElementById('save-key-btn');
    const generateBtn = document.getElementById('generate-btn');
    const storyText = document.getElementById('story-text');
    const loading = document.getElementById('loading');
    const storyContainer = document.getElementById('story-container');
    
    // Load saved API key
    const savedKey = getApiKey();
    if (savedKey) {
        apiKeyInput.value = savedKey;
    }
    
    // Save API key button handler
    saveKeyBtn.addEventListener('click', () => {
        const key = apiKeyInput.value.trim();
        if (key) {
            saveApiKey(key);
            alert('API key saved! You can now generate stories.');
        } else {
            alert('Please enter a valid API key.');
        }
    });
    
    // Generate story button handler
    generateBtn.addEventListener('click', async () => {
        const apiKey = getApiKey();
        
        if (!apiKey) {
            alert('Please enter and save your Gemini API key first!');
            return;
        }
        
        // Show loading state
        loading.classList.remove('hidden');
        storyContainer.style.display = 'none';
        generateBtn.disabled = true;
        storyText.textContent = '';
        
        try {
            const story = await generateSpookyStory(apiKey);
            storyText.textContent = story;
            storyContainer.style.display = 'block';
        } catch (error) {
            console.error('Error generating story:', error);
            storyText.textContent = `Oops! Something went wrong: ${error.message}\n\nPlease check your API key and try again.`;
            storyContainer.style.display = 'block';
        } finally {
            loading.classList.add('hidden');
            generateBtn.disabled = false;
        }
    });
});

// Generate spooky story using Gemini API
async function generateSpookyStory(apiKey) {
    const prompt = `Write a short spooky Halloween story (3-5 paragraphs). Make it creepy and atmospheric with vivid descriptions. Include supernatural elements like ghosts, spirits, or mysterious occurrences. Make each story unique and engaging.`;
    
    const url = `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
    
    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            contents: [{
                parts: [{
                    text: prompt
                }]
            }],
            generationConfig: {
                temperature: 0.9,
                topK: 40,
                topP: 0.95,
                maxOutputTokens: 1024,
            }
        })
    });
    
    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error?.message || `API request failed with status ${response.status}`);
    }
    
    const data = await response.json();
    console.log(data)
    
    if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
        throw new Error('Invalid response from API');
    }
    
    const story = data.candidates[0].content.parts[0].text;
    
    if (!story || story.trim().length === 0) {
        throw new Error('Empty story received from API');
    }
    
    return story.trim();
}

