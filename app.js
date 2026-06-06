// State
let selectedProduct = null;
let currentStep = 1;

// Elements
const heroSection = document.getElementById('hero');
const productsSection = document.getElementById('produtos');
const customizerSection = document.getElementById('customizer');
const steps = document.querySelectorAll('.step');
const previewImage = document.getElementById('preview-image');
const previewText = document.getElementById('preview-text');
const customTextInput = document.getElementById('custom-text');
const fontBtns = document.querySelectorAll('.font-btn');

const loginBtn = document.getElementById('login-btn');
const loginModal = document.getElementById('login-modal');
const closeModal = document.getElementById('close-modal');

// Product Selection
function selectProduct(productType) {
    selectedProduct = productType;
    
    // Update Image
    if (productType === 'mug') {
        previewImage.src = 'assets/mug.png';
        // Adjust text position for mug
        previewText.style.top = '50%';
        previewText.style.transform = 'translate(-50%, -50%) rotate(-5deg)';
    } else {
        previewImage.src = 'assets/pen.png';
        // Adjust text position for pen
        previewText.style.top = '55%';
        previewText.style.transform = 'translate(-50%, -50%) rotate(0deg)';
    }

    // Switch Views
    heroSection.style.display = 'none';
    productsSection.style.display = 'none';
    customizerSection.style.display = 'block';

    // Update Progress
    updateProgress(2);
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goBackToProducts() {
    customizerSection.style.display = 'none';
    heroSection.style.display = 'flex';
    productsSection.style.display = 'block';
    
    // Reset customizer
    customTextInput.value = '';
    previewText.textContent = '';
    
    updateProgress(1);
}

function goToCheckout() {
    updateProgress(3);
    alert('Redirecionando para o Checkout Seguro... (Mock)');
}

// Progress Map
function updateProgress(stepNumber) {
    currentStep = stepNumber;
    steps.forEach(step => {
        if (parseInt(step.dataset.step) <= currentStep) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });
}

// Real-time Customization
customTextInput.addEventListener('input', (e) => {
    previewText.textContent = e.target.value;
});

fontBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        // Remove active class from all
        fontBtns.forEach(b => b.classList.remove('active'));
        // Add to clicked
        btn.classList.add('active');
        
        // Update font
        const fontName = btn.dataset.font;
        previewText.style.fontFamily = fontName;
    });
});

// Login Modal
loginBtn.addEventListener('click', () => {
    loginModal.classList.add('active');
});

closeModal.addEventListener('click', () => {
    loginModal.classList.remove('active');
});

window.addEventListener('click', (e) => {
    if (e.target === loginModal) {
        loginModal.classList.remove('active');
    }
});

document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Login Efetuado com Sucesso!');
    loginModal.classList.remove('active');
});
