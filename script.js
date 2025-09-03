class BadgeValidator {
    constructor() {
        this.badgeText = document.getElementById('badgeText');
        this.badgeSize = document.getElementById('badgeSize');
        this.badge = document.getElementById('badge');
        this.badgeTextDisplay = document.getElementById('badgeTextDisplay');
        this.charCount = document.getElementById('charCount');
        this.charLimit = document.getElementById('charLimit');
        this.statusMessage = document.getElementById('statusMessage');
        
        this.sizeConfigs = {
            small: { charLimit: 12 },
            medium: { charLimit: 8 }
        };
        
        this.currentSize = 'small';
        this.guideLinePosition = 0;
        
        this.initialize();
    }
    
    initialize() {
        this.setupEventListeners();
        this.updateSizeConfig();
        this.updatePreview();
        this.calculateGuideLinePosition();
    }
    
    setupEventListeners() {
        this.badgeText.addEventListener('input', () => this.updatePreview());
        this.badgeSize.addEventListener('change', () => this.updateSizeConfig());
        window.addEventListener('resize', () => this.calculateGuideLinePosition());
    }
    
    updateSizeConfig() {
        this.currentSize = this.badgeSize.value;
        const config = this.sizeConfigs[this.currentSize];
        
        this.charLimit.textContent = config.charLimit;
        this.badgeText.removeAttribute('maxlength');
        
        // Clear the text input and reset to default
        this.badgeText.value = '';
        
        // Remove previous size classes
        this.badge.classList.remove('large');
        
        // Apply size-specific styling
        if (this.currentSize === 'medium') {
            this.badge.classList.add('large');
        }
        
        this.updatePreview();
    }
    
    updatePreview() {
        const text = this.badgeText.value || 'تخفیف';
        this.badgeTextDisplay.textContent = text;
        this.charCount.textContent = this.badgeText.value.length;
        
        this.checkOverflow();
    }
    
    calculateGuideLinePosition() {
        const previewRect = document.querySelector('.preview-image').getBoundingClientRect();
        const guideLine = document.querySelector('.guide-line');
        const guideLineRect = guideLine.getBoundingClientRect();
        
        this.guideLinePosition = guideLineRect.left - previewRect.left;
    }
    
    checkOverflow() {
        const badgeRect = this.badge.getBoundingClientRect();
        const previewRect = document.querySelector('.preview-image').getBoundingClientRect();
        const guideLine = document.querySelector('.guide-line');
        const guideLineRect = guideLine.getBoundingClientRect();
        
        const badgeRightEdge = badgeRect.right - previewRect.left;
        const guideLineLeft = guideLineRect.left - previewRect.left;
        
        if (badgeRightEdge > guideLineLeft) {
            const overflowWidth = badgeRightEdge - guideLineLeft;
            const totalWidth = badgeRect.width;
            const overflowPercentage = (overflowWidth / totalWidth) * 100;
            
            this.badge.style.setProperty('--overflow-start', `${100 - overflowPercentage}%`);
            this.badge.style.setProperty('--overflow-width', `${overflowWidth}px`);
            this.badge.classList.add('overflow');
            this.statusMessage.style.display = 'flex';
        } else {
            this.badge.classList.remove('overflow');
            this.statusMessage.style.display = 'none';
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new BadgeValidator();
});
